'use client';

import { useCallback, useState } from 'react';
import {
  collection,
  documentId,
  getCountFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
  type DocumentData,
  type Query,
  type QueryConstraint,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { countries, serviceTypes } from '@/lib/constants';
import { ALL_DOCUMENT_IDS } from '@/utils/documentRequirements';
import type { User, Order } from '@/types';
import type { AdminCounts, AdminOrderStats } from '@/components/admin/types';

export const ADMIN_PAGE_SIZE = 50;
// Firestore 'in' queries accept at most 30 values
const IN_CHUNK_SIZE = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

const countOf = async (q: Query<DocumentData>): Promise<number> =>
  (await getCountFromServer(q)).data().count;

const chunk = <T,>(items: T[], size: number): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
};

/** Loads profile docs for the given ids only, in 'in' chunks of ≤30 ids. */
const fetchProfilesById = async (collectionName: string, ids: string[]) => {
  const profiles = new Map<string, DocumentData>();
  await Promise.all(
    chunk(ids, IN_CHUNK_SIZE).map(async (ids) => {
      const snap = await getDocs(
        query(collection(db, collectionName), where(documentId(), 'in', ids))
      );
      snap.forEach((d) => profiles.set(d.id, d.data()));
    })
  );
  return profiles;
};

const mergeProfiles = async (users: User[]): Promise<User[]> => {
  const clientIds = users.filter((u) => u.role === 'client').map((u) => u.uid);
  const courierIds = users.filter((u) => u.role === 'curier').map((u) => u.uid);
  const [clientProfiles, courierProfiles] = await Promise.all([
    fetchProfilesById('profil_client', clientIds),
    fetchProfilesById('profil_curier', courierIds),
  ]);

  return users.map((u) => {
    if (u.role === 'client' && clientProfiles.has(u.uid)) {
      const profile = clientProfiles.get(u.uid)!;
      return {
        ...u,
        nume: profile.nume || u.nume,
        prenume: profile.prenume || u.prenume,
        telefon: profile.telefon || u.telefon,
      };
    }
    if (u.role === 'curier' && courierProfiles.has(u.uid)) {
      const profile = courierProfiles.get(u.uid)!;
      return {
        ...u,
        nume: profile.nume || u.nume,
        prenume: profile.prenume || u.prenume,
        telefon: profile.telefon || u.telefon,
        firma: profile.firma, // Company name for couriers
      };
    }
    return u;
  });
};

const fetchUsersPage = async (cursor: QueryDocumentSnapshot | null) => {
  // documentId ordering includes every user doc (orderBy on a field would drop docs missing it)
  const constraints: QueryConstraint[] = [orderBy(documentId())];
  if (cursor) constraints.push(startAfter(cursor));
  constraints.push(limit(ADMIN_PAGE_SIZE));
  const snap = await getDocs(query(collection(db, 'users'), ...constraints));
  const users = await mergeProfiles(
    snap.docs.map((d) => ({ uid: d.id, ...d.data() }) as User)
  );
  return {
    users,
    cursor: snap.docs[snap.docs.length - 1] ?? cursor,
    hasMore: snap.docs.length === ADMIN_PAGE_SIZE,
  };
};

const fetchOrdersPage = async (cursor: QueryDocumentSnapshot | null) => {
  const constraints: QueryConstraint[] = [orderBy('timestamp', 'desc')];
  if (cursor) constraints.push(startAfter(cursor));
  constraints.push(limit(ADMIN_PAGE_SIZE));
  const snap = await getDocs(query(collection(db, 'comenzi'), ...constraints));
  return {
    orders: snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Order),
    cursor: snap.docs[snap.docs.length - 1] ?? cursor,
    hasMore: snap.docs.length === ADMIN_PAGE_SIZE,
  };
};

const fetchCounts = async (): Promise<AdminCounts> => {
  const usersRef = collection(db, 'users');
  const ordersRef = collection(db, 'comenzi');
  const profilesRef = collection(db, 'profil_curier');
  const statuses = ['noua', 'in_lucru', 'livrata', 'anulata'] as const;

  const [usersTotal, clients, couriers, ordersTotal, statusCounts, pendingPerDoc] =
    await Promise.all([
      countOf(usersRef),
      countOf(query(usersRef, where('role', '==', 'client'))),
      countOf(query(usersRef, where('role', '==', 'curier'))),
      countOf(ordersRef),
      Promise.all(statuses.map((s) => countOf(query(ordersRef, where('status', '==', s))))),
      // One courier profile can hold at most one entry per document id, so summing
      // per-id counts gives the total number of pending documents.
      Promise.all(
        ALL_DOCUMENT_IDS.map((id) =>
          countOf(query(profilesRef, where(`documents.${id}.status`, '==', 'pending')))
        )
      ),
    ]);

  return {
    usersTotal,
    clients,
    couriers,
    ordersTotal,
    ordersByStatus: {
      noua: statusCounts[0],
      in_lucru: statusCounts[1],
      livrata: statusCounts[2],
      anulata: statusCounts[3],
    },
    pendingDocuments: pendingPerDoc.reduce((sum, n) => sum + n, 0),
  };
};

const fetchOrderStats = async (): Promise<AdminOrderStats> => {
  const ordersRef = collection(db, 'comenzi');
  const now = Date.now();
  const serviceIds = serviceTypes.map((s) => s.id);
  const countryCodes = countries.map((c) => c.code);

  const [last7Days, last30Days, byServiceArr, byCountryArr, deliveredArr] = await Promise.all([
    countOf(query(ordersRef, where('timestamp', '>', now - 7 * DAY_MS))),
    countOf(query(ordersRef, where('timestamp', '>', now - 30 * DAY_MS))),
    Promise.all(serviceIds.map((id) => countOf(query(ordersRef, where('serviciu', '==', id))))),
    Promise.all(
      countryCodes.map((code) => countOf(query(ordersRef, where('tara_ridicare', '==', code))))
    ),
    Promise.all(
      serviceIds.map((id) =>
        countOf(query(ordersRef, where('status', '==', 'livrata'), where('serviciu', '==', id)))
      )
    ),
  ]);

  const toRecord = (keys: string[], values: number[]) =>
    keys.reduce<Record<string, number>>((acc, key, i) => {
      if (values[i] > 0) acc[key] = values[i];
      return acc;
    }, {});

  return {
    last7Days,
    last30Days,
    byService: toRecord(serviceIds, byServiceArr),
    byCountry: toRecord(countryCodes, byCountryArr),
    deliveredByService: toRecord(serviceIds, deliveredArr),
  };
};

/**
 * Admin dashboard data: server-side counters plus cursor-paginated users/orders lists.
 * Lists hold only the pages loaded so far; counters always reflect the whole collection.
 */
export function useAdminDashboardData() {
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [counts, setCounts] = useState<AdminCounts | null>(null);
  const [orderStats, setOrderStats] = useState<AdminOrderStats | null>(null);
  const [usersCursor, setUsersCursor] = useState<QueryDocumentSnapshot | null>(null);
  const [ordersCursor, setOrdersCursor] = useState<QueryDocumentSnapshot | null>(null);
  const [hasMoreUsers, setHasMoreUsers] = useState(false);
  const [hasMoreOrders, setHasMoreOrders] = useState(false);
  const [loadingMoreUsers, setLoadingMoreUsers] = useState(false);
  const [loadingMoreOrders, setLoadingMoreOrders] = useState(false);
  const [loadingOrderStats, setLoadingOrderStats] = useState(false);

  const refreshCounts = useCallback(async () => {
    setCounts(await fetchCounts());
  }, []);

  /** Reloads counters and the first page of each list (resets pagination). */
  const loadInitial = useCallback(async () => {
    const [usersPage, ordersPage, newCounts] = await Promise.all([
      fetchUsersPage(null),
      fetchOrdersPage(null),
      fetchCounts(),
    ]);
    setUsers(usersPage.users);
    setUsersCursor(usersPage.cursor);
    setHasMoreUsers(usersPage.hasMore);
    setOrders(ordersPage.orders);
    setOrdersCursor(ordersPage.cursor);
    setHasMoreOrders(ordersPage.hasMore);
    setCounts(newCounts);
    setOrderStats(null);
  }, []);

  const loadMoreUsers = useCallback(async () => {
    if (!usersCursor || loadingMoreUsers) return;
    setLoadingMoreUsers(true);
    try {
      const page = await fetchUsersPage(usersCursor);
      setUsers((prev) => [...prev, ...page.users.filter((u) => !prev.some((p) => p.uid === u.uid))]);
      setUsersCursor(page.cursor);
      setHasMoreUsers(page.hasMore);
    } finally {
      setLoadingMoreUsers(false);
    }
  }, [usersCursor, loadingMoreUsers]);

  const loadMoreOrders = useCallback(async () => {
    if (!ordersCursor || loadingMoreOrders) return;
    setLoadingMoreOrders(true);
    try {
      const page = await fetchOrdersPage(ordersCursor);
      setOrders((prev) => [...prev, ...page.orders.filter((o) => !prev.some((p) => p.id === o.id))]);
      setOrdersCursor(page.cursor);
      setHasMoreOrders(page.hasMore);
    } finally {
      setLoadingMoreOrders(false);
    }
  }, [ordersCursor, loadingMoreOrders]);

  const loadOrderStats = useCallback(async () => {
    setLoadingOrderStats(true);
    try {
      setOrderStats(await fetchOrderStats());
    } finally {
      setLoadingOrderStats(false);
    }
  }, []);

  return {
    users,
    setUsers,
    orders,
    setOrders,
    counts,
    orderStats,
    hasMoreUsers,
    hasMoreOrders,
    loadingMoreUsers,
    loadingMoreOrders,
    loadingOrderStats,
    loadInitial,
    loadMoreUsers,
    loadMoreOrders,
    refreshCounts,
    loadOrderStats,
  };
}
