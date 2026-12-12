'use client';

import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { logError } from '@/lib/errorMessages';
import { getOrderNumbersForCourier } from '@/utils/firestoreLookups';
import type { CourierRecentMessage } from '@/types';

const RECENT_MESSAGES_FETCH_LIMIT = 10;
const RECENT_MESSAGES_SHOWN = 5;

/**
 * Real-time "recent messages" feed for the courier dashboard: the latest client chat
 * messages and admin messages addressed to this courier, grouped by sender.
 */
export function useCourierRecentMessages(userId: string | undefined) {
  const [recentMessages, setRecentMessages] = useState<CourierRecentMessage[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!userId) return;

    const qClient = query(
      collection(db, 'mesaje'),
      where('courierId', '==', userId),
      where('senderRole', '==', 'client'),
      orderBy('createdAt', 'desc'),
      limit(RECENT_MESSAGES_FETCH_LIMIT)
    );

    const qAdmin = query(
      collection(db, 'admin_messages'),
      where('participants', 'array-contains', userId),
      orderBy('createdAt', 'desc'),
      limit(RECENT_MESSAGES_FETCH_LIMIT)
    );

    let allMessagesFromBoth: CourierRecentMessage[] = [];
    let clientMessagesLoaded = false;
    let adminMessagesLoaded = false;
    let active = true;

    const processMessages = () => {
      if (!active || !clientMessagesLoaded || !adminMessagesLoaded) return;

      // Keep the most recent message per sender and count unread per sender
      const senderMessageMap = new Map<string, CourierRecentMessage>();
      const senderUnreadCount = new Map<string, number>();

      allMessagesFromBoth.forEach(msg => {
        if (msg.senderId) {
          const existing = senderMessageMap.get(msg.senderId);
          if (!msg.read) {
            senderUnreadCount.set(msg.senderId, (senderUnreadCount.get(msg.senderId) || 0) + 1);
          }
          if (!existing || msg.createdAt > existing.createdAt) {
            senderMessageMap.set(msg.senderId, msg);
          }
        }
      });

      const uniqueMessages = Array.from(senderMessageMap.values())
        .map(msg => {
          const count = senderUnreadCount.get(msg.senderId!);
          return {
            ...msg,
            unreadCount: count && count > 0 ? count : undefined
          };
        })
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, RECENT_MESSAGES_SHOWN);

      setRecentMessages(uniqueMessages);
      setUnreadCount(Array.from(senderUnreadCount.values()).reduce((sum, count) => sum + count, 0));
    };

    const unsubscribeClient = onSnapshot(qClient, async (snapshot) => {
      // Batched + cached lookup; denied reads resolve to undefined instead of failing all
      const orderIds = snapshot.docs.map(d => d.data().orderId as string).filter(Boolean);
      let orderNumbers: Record<string, number | undefined> = {};
      try {
        orderNumbers = await getOrderNumbersForCourier(orderIds);
      } catch (error) {
        logError(error, 'Error loading order numbers for recent messages');
      }

      const clientMessages: CourierRecentMessage[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          orderId: data.orderId || '',
          orderNumber: orderNumbers[data.orderId],
          clientId: data.clientId,
          senderName: data.senderName || 'Client',
          senderRole: 'client',
          message: data.message || '',
          createdAt: data.createdAt?.toDate?.() || new Date(),
          read: data.readByCourier === true,
          senderId: data.senderId,
        };
      });

      allMessagesFromBoth = [
        ...clientMessages,
        ...allMessagesFromBoth.filter(m => m.senderRole !== 'client')
      ];
      clientMessagesLoaded = true;
      processMessages();
    }, (error) => {
      logError(error, 'Error listening to client messages');
    });

    const unsubscribeAdmin = onSnapshot(qAdmin, (snapshot) => {
      const adminMessages: CourierRecentMessage[] = [];

      snapshot.docs.forEach((docSnap) => {
        const data = docSnap.data();
        // Only messages sent by admin TO this courier
        if (data.senderRole === 'admin' && data.receiverId === userId) {
          adminMessages.push({
            id: docSnap.id,
            orderId: '', // Admin messages don't have orderId
            senderName: data.senderName || 'Admin',
            senderRole: 'admin',
            message: data.message || '',
            createdAt: data.createdAt?.toDate?.() || new Date(),
            read: data.read === true,
            senderId: data.senderId,
          });
        }
      });

      allMessagesFromBoth = [
        ...allMessagesFromBoth.filter(m => m.senderRole !== 'admin'),
        ...adminMessages
      ];
      adminMessagesLoaded = true;
      processMessages();
    }, (error) => {
      logError(error, 'Error listening to admin messages');
    });

    return () => {
      active = false;
      unsubscribeClient();
      unsubscribeAdmin();
    };
  }, [userId]);

  return { recentMessages, unreadCount };
}
