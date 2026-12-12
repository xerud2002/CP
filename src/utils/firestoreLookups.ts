/**
 * Batched, cached Firestore lookups used by dashboard feeds to avoid N+1 getDoc calls.
 */
import {
  collection,
  doc,
  documentId,
  getDoc,
  getDocs,
  query,
  where,
  type DocumentData,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Firestore 'in' filters accept at most 30 values
export const IN_QUERY_LIMIT = 30;

export function chunkArray<T>(items: T[], size: number = IN_QUERY_LIMIT): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) chunks.push(items.slice(i, i + size));
  return chunks;
}

// Public courier company names rarely change; cache them for the session.
const courierNameCache = new Map<string, string | null>();

/**
 * Resolves courier company names from `profil_curier_public` with chunked 'in' queries.
 * Only verified profiles are publicly readable, so the query filters on `verified == true`
 * (unverified/missing profiles resolve to null).
 */
export async function getCourierPublicNames(courierIds: string[]): Promise<Record<string, string | null>> {
  const ids = Array.from(new Set(courierIds.filter(Boolean)));
  const missing = ids.filter((id) => !courierNameCache.has(id));

  await Promise.all(
    chunkArray(missing).map(async (chunk) => {
      const snap = await getDocs(
        query(
          collection(db, 'profil_curier_public'),
          where('verified', '==', true),
          where(documentId(), 'in', chunk)
        )
      );
      const found = new Set<string>();
      snap.forEach((d) => {
        found.add(d.id);
        courierNameCache.set(d.id, (d.data().firma as string) || null);
      });
      chunk.forEach((id) => {
        if (!found.has(id)) courierNameCache.set(id, null);
      });
    })
  );

  return Object.fromEntries(ids.map((id) => [id, courierNameCache.get(id) ?? null]));
}

/**
 * Loads the given orders owned by `clientId` with chunked 'in' queries
 * (the owner filter keeps the query provable against the `comenzi` read rule).
 */
export async function getClientOrdersByIds(
  clientId: string,
  orderIds: string[]
): Promise<Map<string, DocumentData>> {
  const ids = Array.from(new Set(orderIds.filter(Boolean)));
  const orders = new Map<string, DocumentData>();
  await Promise.all(
    chunkArray(ids).map(async (chunk) => {
      const snap = await getDocs(
        query(
          collection(db, 'comenzi'),
          where('uid_client', '==', clientId),
          where(documentId(), 'in', chunk)
        )
      );
      snap.forEach((d) => orders.set(d.id, d.data()));
    })
  );
  return orders;
}

// Order numbers never change once assigned; cache them for the session.
const orderNumberCache = new Map<string, number | undefined>();

/**
 * Resolves order numbers for a courier. Tries the private order first (readable once
 * assigned), then the redacted `comenzi_public` doc (readable while the order is open).
 * Lookups that are denied resolve to undefined instead of failing the whole batch.
 */
export async function getOrderNumbersForCourier(orderIds: string[]): Promise<Record<string, number | undefined>> {
  const ids = Array.from(new Set(orderIds.filter(Boolean)));
  const missing = ids.filter((id) => !orderNumberCache.has(id));

  await Promise.all(
    missing.map(async (orderId) => {
      for (const collectionName of ['comenzi', 'comenzi_public']) {
        try {
          const snap = await getDoc(doc(db, collectionName, orderId));
          if (snap.exists() && snap.data().orderNumber !== undefined) {
            orderNumberCache.set(orderId, snap.data().orderNumber);
            return;
          }
        } catch {
          // Permission denied on this projection; try the next one
        }
      }
    })
  );

  return Object.fromEntries(ids.map((id) => [id, orderNumberCache.get(id)]));
}
