'use client';

import { useState, useEffect, useCallback } from 'react';
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Order } from '@/types';

export const CLIENT_ORDERS_PAGE_SIZE = 50;

interface UseClientOrdersLoaderProps {
  userId: string;
  countryFilter?: string;
  serviceFilter?: string;
  searchQuery?: string;
  sortBy?: string;
  initialExpandedOrderId?: string | null;
  /** Subscribe to the client's incoming messages to compute per-order unread counts */
  trackUnread?: boolean;
}

export function useClientOrdersLoader({ 
  userId, 
  countryFilter, 
  serviceFilter, 
  searchQuery,
  sortBy = 'newest',
  initialExpandedOrderId,
  trackUnread = false
}: UseClientOrdersLoaderProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  // Real-time window grows by one page per "load more"
  const [pageLimit, setPageLimit] = useState(CLIENT_ORDERS_PAGE_SIZE);
  const [hasMore, setHasMore] = useState(false);
  const [expandedChats, setExpandedChats] = useState<Set<string>>(new Set());
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});

  // Auto-expand chat when initialExpandedOrderId is provided
  useEffect(() => {
    if (initialExpandedOrderId && !loading && orders.length > 0) {
      const orderExists = orders.some(o => o.id === initialExpandedOrderId);
      if (orderExists) {
        setExpandedChats(new Set([initialExpandedOrderId]));
        // Scroll to the order
        setTimeout(() => {
          const orderElement = document.getElementById(`order-${initialExpandedOrderId}`);
          if (orderElement) {
            orderElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 100);
      }
    }
  }, [initialExpandedOrderId, loading, orders]);
  // Load orders
  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    // Full-page spinner only for the first page; "load more" keeps the list visible
    if (pageLimit === CLIENT_ORDERS_PAGE_SIZE) setLoading(true);

    const q = query(
      collection(db, 'comenzi'),
      where('uid_client', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(pageLimit)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setHasMore(snapshot.size >= pageLimit);
      const ordersData = snapshot.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        .filter((order) => (order as Order & { archived?: boolean }).archived !== true) as Order[]; // Filter archived orders client-side
      
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error('Error loading orders:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId, pageLimit]);

  const loadMore = useCallback(() => {
    setPageLimit(prev => prev + CLIENT_ORDERS_PAGE_SIZE);
  }, []);

  // Track unread messages (opt-in) - single query for messages received from couriers
  useEffect(() => {
    if (!trackUnread || !userId || orders.length === 0) return;

    const messagesQuery = query(
      collection(db, 'mesaje'),
      where('clientId', '==', userId),
      where('senderRole', '==', 'curier')
    );

    const unsubscribe = onSnapshot(messagesQuery, (snapshot) => {
      const counts: Record<string, number> = {};
      const orderIds = orders.map(o => o.id).filter(Boolean);
      
      // Initialize all orders with 0
      orderIds.forEach(id => { if (id) counts[id] = 0; });
      
      // Count unread per order
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        const orderId = data.orderId;
        
        // Only count if this order is in our list and message is unread
        if (orderIds.includes(orderId) && data.senderId !== userId && data.readByClient !== true) {
          counts[orderId] = (counts[orderId] || 0) + 1;
        }
      });
      
      setUnreadCounts(counts);
    });

    return () => unsubscribe();
  }, [trackUnread, userId, orders]);

  // Filter orders - normalize service names and check country, status, search
  const filteredOrders = orders.filter(order => {
    // Country filter (checks both expeditor and destinatar)
    if (countryFilter && countryFilter !== 'all') {
      const selectedCountryCode = countryFilter.toLowerCase();
      const orderExpeditorCode = (order.expeditorTara || order.tara_ridicare || '').toLowerCase().trim();
      const orderDestinatarCode = (order.destinatarTara || order.tara_livrare || '').toLowerCase().trim();
      
      // Check if either expeditor or destinatar country matches
      if (orderExpeditorCode !== selectedCountryCode && orderDestinatarCode !== selectedCountryCode) {
        return false;
      }
    }
    
    // Service filter
    if (serviceFilter && serviceFilter !== 'all') {
      const normalizedServiceFilter = serviceFilter.toLowerCase().trim();
      const normalizedOrderService = (order.serviciu || '').toLowerCase().trim();
      
      if (normalizedOrderService !== normalizedServiceFilter) {
        return false;
      }
    }

    // Search filter (order number, cities)
    if (searchQuery && searchQuery.trim() !== '') {
      const search = searchQuery.toLowerCase().trim();
      const orderNumber = `#cp${order.orderNumber || ''}`.toLowerCase();
      const pickupCity = (order.oras_ridicare || '').toLowerCase();
      const deliveryCity = (order.oras_livrare || '').toLowerCase();
      
      const matches = orderNumber.includes(search) || 
                     pickupCity.includes(search) || 
                     deliveryCity.includes(search);
      
      if (!matches) {
        return false;
      }
    }
    
    return true;
  });

  // Sort orders
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    const aTime = a.createdAt instanceof Date ? a.createdAt.getTime() : (a.createdAt?.toDate?.().getTime() || 0);
    const bTime = b.createdAt instanceof Date ? b.createdAt.getTime() : (b.createdAt?.toDate?.().getTime() || 0);
    
    switch (sortBy) {
      case 'oldest':
        return aTime - bTime;
      case 'newest':
      default:
        return bTime - aTime;
    }
  });

  // Toggle chat expansion
  const toggleChat = useCallback((orderId: string) => {
    setExpandedChats(prev => {
      const newSet = new Set(prev);
      if (newSet.has(orderId)) {
        newSet.delete(orderId);
      } else {
        newSet.add(orderId);
      }
      return newSet;
    });
  }, []);

  return {
    orders: sortedOrders,
    loading,
    hasMore,
    loadMore,
    expandedChats,
    unreadCounts,
    toggleChat
  };
}
