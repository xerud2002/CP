'use client';

import { useCallback } from 'react';
import { doc, collection, query, where, getDocs, writeBatch, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { showSuccess, showError, showWarning } from '@/lib/toast';
import { logError } from '@/lib/errorMessages';
import { showConfirm } from '@/components/ui/ConfirmModal';
import { transitionToFinalizata, canFinalizeOrder } from '@/utils/orderStatusHelpers';
import { serverTimestamp } from 'firebase/firestore';
import type { Order } from '@/types';

export function useClientOrderActions() {
  const handleDelete = useCallback(async (order: Order, onSuccess?: () => void) => {
    if (!order.id) {
      showError('ID comandă invalid');
      return;
    }

    const confirmed = await showConfirm({
      title: 'Arhivează comanda',
      message: `Comanda #${order.orderNumber || order.id} va fi arhivată și ștearsă automat după 30 zile. Vrei să continui?`,
      confirmText: 'Arhivează',
      cancelText: 'Anulează',
      variant: 'warning'
    });

    if (!confirmed) return;

    try {
      if (process.env.NODE_ENV === 'development') {
        console.log('🗂️ Arhivare comandă:', order.id);
      }
      
      // Archive order
      const archiveBatch = writeBatch(db);
      archiveBatch.update(doc(db, 'comenzi', order.id), {
        archived: true,
        archivedAt: serverTimestamp()
      });
      archiveBatch.update(doc(db, 'comenzi_public', order.id), { archived: true });
      await archiveBatch.commit();

      // Delete all messages associated with this order
      const messagesQuery = query(
        collection(db, 'mesaje'),
        where('orderId', '==', order.id),
        where('clientId', '==', order.uid_client)
      );
      const messagesSnapshot = await getDocs(messagesQuery);
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`📨 Găsite ${messagesSnapshot.size} mesaje de șters`);
      }
      
      if (!messagesSnapshot.empty) {
        const batch = writeBatch(db);
        messagesSnapshot.docs.forEach((docSnap) => {
          batch.delete(docSnap.ref);
        });
        await batch.commit();
      }

      showSuccess('Comanda a fost arhivată! Va fi ștearsă definitiv după 30 zile.');
      
      // Wait 1 second for Firestore sync, then force page reload to refresh all listeners
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (typeof window !== 'undefined') {
        window.location.reload();
      }
      
      onSuccess?.();
    } catch (error) {
      console.error('❌ Eroare la arhivare:', error);
      logError(error, 'handleDelete');
      showError('Eroare la arhivarea comenzii');
    }
  }, []);

  const handleFinalizeOrder = useCallback(async (order: Order, onSuccess?: () => void) => {
    if (!order.id || !order.status) {
      showError('Comandă invalidă');
      return;
    }

    if (!canFinalizeOrder(order.status)) {
      showWarning('Poți finaliza doar comenzile cu statusul "În Lucru"!');
      return;
    }

    const confirmed = await showConfirm({
      title: 'Finalizare comandă',
      message: `Confirmă finalizarea comenzii #${order.orderNumber || order.id}.`,
      confirmText: 'Finalizează',
      cancelText: 'Anulează',
      variant: 'info'
    });

    if (!confirmed) return;

    try {
      // Get courier info if not already in order
      let courierInfo = order.courierId ? {
        courierId: order.courierId,
        courierName: order.courierName || 'Curier'
      } : undefined;

      // If courier info missing, try to get from messages (first courier who messaged)
      if (!courierInfo) {
        const firstCourierSnap = await getDocs(query(
          collection(db, 'mesaje'),
          where('orderId', '==', order.id),
          where('clientId', '==', order.uid_client),
          where('senderRole', '==', 'curier'),
          limit(1)
        ));
        if (!firstCourierSnap.empty) {
          const firstCourierMsg = firstCourierSnap.docs[0].data();
          if (firstCourierMsg.courierId) {
            courierInfo = {
              courierId: firstCourierMsg.courierId,
              courierName: firstCourierMsg.senderName || 'Curier'
            };
          }
        }
      }

      const success = await transitionToFinalizata(order.id, order.status, courierInfo);
      if (success) {
        onSuccess?.();
      }
    } catch (error) {
      logError(error, 'handleFinalizeOrder');
      showError('Eroare la finalizarea comenzii');
    }
  }, []);

  return {
    handleDelete,
    handleFinalizeOrder
  };
}
