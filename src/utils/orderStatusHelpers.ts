/**
 * Order status transition helpers
 */

import { doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { showSuccess, showError } from '@/lib/toast';

/**
 * Transition order status from 'noua' to 'in_lucru'
 * This happens automatically when a courier sends a message or makes an offer
 */
export const transitionToInLucru = async (
  orderId: string,
  currentStatus: string,
  courierInfo: { courierId: string; courierName: string }
): Promise<boolean> => {
  if (currentStatus !== 'noua') {
    return false;
  }

  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'comenzi', orderId), {
      status: 'in_lucru',
      courierId: courierInfo.courierId,
      courierName: courierInfo.courierName,
      statusUpdatedAt: serverTimestamp(),
      inLucruAt: serverTimestamp(),
    });
    batch.update(doc(db, 'comenzi_public', orderId), { status: 'in_lucru' });
    await batch.commit();
    // Transition successful
    return true;
  } catch (error) {
    console.error('Error transitioning to in_lucru:', error);
    return false;
  }
};

/**
 * Transition order status to 'livrata' (finalized)
 * Can only be done if current status is 'in_lucru'
 */
export const transitionToFinalizata = async (
  orderId: string, 
  currentStatus: string, 
  courierInfo?: { courierId: string; courierName: string }
): Promise<boolean> => {
  if (currentStatus !== 'in_lucru') {
    showError('Poți finaliza doar comenzile cu statusul "În Lucru"!');
    return false;
  }

  try {
    const updateData: Record<string, unknown> = {
      status: 'livrata',
      statusUpdatedAt: serverTimestamp(),
      finalizataAt: serverTimestamp(),
    };

    // Store courier info if provided
    if (courierInfo) {
      updateData.courierId = courierInfo.courierId;
      updateData.courierName = courierInfo.courierName;
    }

    const batch = writeBatch(db);
    batch.update(doc(db, 'comenzi', orderId), updateData);
    batch.update(doc(db, 'comenzi_public', orderId), { status: 'livrata' });
    await batch.commit();
    showSuccess('Comanda a fost marcată ca finalizată!');
    return true;
  } catch (error) {
    showError(error);
    return false;
  }
};

/**
 * Check if an order can be edited based on its status
 */
export const canEditOrder = (status: string): boolean => {
  return status === 'noua';
};

/**
 * Check if an order can be deleted based on its status
 */
export const canDeleteOrder = (status: string): boolean => {
  return status === 'noua';
};

/**
 * Check if an order can be finalized based on its status
 */
export const canFinalizeOrder = (status: string): boolean => {
  return status === 'in_lucru';
};


