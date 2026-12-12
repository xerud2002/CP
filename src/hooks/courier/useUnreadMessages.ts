import { useState, useEffect, useMemo } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Order } from '@/types';

/**
 * Custom hook to track unread message counts for courier orders.
 * Uses a single listener on messages sent by clients to this courier and
 * derives per-order counts locally (no per-order listeners).
 *
 * @param userId - Current user ID (courier)
 * @param orders - Array of orders to track
 * @returns Record of order ID to unread count
 */
export function useUnreadMessages(userId: string | undefined, orders: Order[]) {
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});

  // Stable key so the listener is only recreated when the tracked order ids change
  const orderIdsKey = useMemo(
    () => orders.filter(o => o.id && o.uid_client).map(o => o.id!).sort().join(','),
    [orders]
  );

  useEffect(() => {
    if (!userId || !orderIdsKey) return;

    const orderIds = new Set(orderIdsKey.split(','));
    const q = query(
      collection(db, 'mesaje'),
      where('courierId', '==', userId),
      where('senderRole', '==', 'client')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const counts: Record<string, number> = {};
      orderIds.forEach(id => { counts[id] = 0; });

      snapshot.docs.forEach(docSnap => {
        const data = docSnap.data();
        const orderId = data.orderId as string | undefined;
        if (orderId && orderIds.has(orderId) && data.senderId !== userId && data.readByCourier !== true) {
          counts[orderId] = (counts[orderId] || 0) + 1;
        }
      });

      setUnreadCounts(counts);
    }, (error) => {
      console.error('Error loading unread messages:', error);
    });

    return () => unsubscribe();
  }, [userId, orderIdsKey]);

  return unreadCounts;
}
