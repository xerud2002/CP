'use client';

import { useEffect, useState } from 'react';
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { logError } from '@/lib/errorMessages';
import { getDocumentRequirements } from '@/utils/documentRequirements';
import type { CourierVerificationData } from '@/types';

// Upper bound for the "new orders since last visit" badge query
const NEW_ORDERS_COUNT_LIMIT = 100;

/**
 * Profile/verification summary and the "new orders since last visit" badge
 * for the courier dashboard. Reads `profil_curier` and `users` once per user.
 */
export function useCourierDashboardData(userId: string | undefined) {
  const [hasNoServices, setHasNoServices] = useState(false);
  const [hasNoProfile, setHasNoProfile] = useState(false);
  const [profileCompletionPercent, setProfileCompletionPercent] = useState(100);
  const [requiredDocsPercent, setRequiredDocsPercent] = useState(100);
  const [userNume, setUserNume] = useState<string | null>(null);
  const [newOrdersCount, setNewOrdersCount] = useState(0);
  const [verificationData, setVerificationData] = useState<CourierVerificationData | undefined>(undefined);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    const fetchNewOrdersCount = async (activeServices: string[]) => {
      try {
        const lastVisit = localStorage.getItem('curier_comenzi_last_visit');
        const lastVisitTimestamp = lastVisit ? parseInt(lastVisit) : 0;

        // Couriers browse open orders through the redacted public projection
        const q = query(
          collection(db, 'comenzi_public'),
          where('status', '==', 'noua'),
          where('archived', '==', false),
          where('createdAt', '>', Timestamp.fromMillis(lastVisitTimestamp)),
          orderBy('createdAt', 'desc'),
          limit(NEW_ORDERS_COUNT_LIMIT)
        );
        const snapshot = await getDocs(q);

        const normalizedActiveServices = activeServices.map(s => s.toLowerCase().trim());
        let count = 0;
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const orderService = String(data.serviciu || data.tipColet || 'Colete').toLowerCase().trim();
          if (activeServices.length === 0 || normalizedActiveServices.includes(orderService)) {
            count++;
          }
        });

        if (!cancelled) setNewOrdersCount(count);
      } catch (error) {
        logError(error, 'Error loading new orders count for courier');
      }
    };

    const fetchUserData = async () => {
      try {
        const [profilSnap, userSnap] = await Promise.all([
          getDoc(doc(db, 'profil_curier', userId)),
          getDoc(doc(db, 'users', userId)),
        ]);
        if (cancelled) return;

        const approvedDocs: string[] = [];
        const pendingDocs: string[] = [];
        let taraSediu = 'RO';
        let tipBusiness = 'pf';
        let profileName: string | null = null;

        if (profilSnap.exists()) {
          const profilData = profilSnap.data();
          if (profilData.nume) {
            profileName = profilData.nume;
            setUserNume(profilData.nume);
          }
          taraSediu = profilData.tara_sediu || profilData.taraSediu || 'RO';
          tipBusiness = profilData.tipBusiness || 'pf';

          const fields = [
            profilData.nume, profilData.telefon, profilData.email,
            profilData.firma, profilData.sediu, profilData.cui, profilData.iban
          ];
          const filled = fields.filter(f => f && String(f).trim() !== '').length;
          setProfileCompletionPercent(Math.round((filled / fields.length) * 100));

          // Profile is complete with name and phone at minimum
          setHasNoProfile(!profilData.nume || !profilData.telefon);

          if (profilData.documents) {
            Object.entries(profilData.documents).forEach(([docId, docData]) => {
              const status = (docData as { status?: string }).status;
              if (status === 'approved') {
                approvedDocs.push(docId);
              } else if (status === 'pending') {
                pendingDocs.push(docId);
              }
            });
          }
        } else {
          setHasNoProfile(true);
        }

        let isVerified = false;
        let activeServices: string[] = [];

        if (userSnap.exists()) {
          const userData = userSnap.data();
          const services = userData.serviciiOferite || [];
          activeServices = Array.isArray(services) ? services : [];
          setHasNoServices(!services || !Array.isArray(services) || services.length === 0);

          isVerified = userData.verified === true;

          const allDocs = getDocumentRequirements(taraSediu, services, tipBusiness as 'pf' | 'firma');
          const requiredDocs = allDocs.filter(d => d.required);
          if (requiredDocs.length > 0) {
            const approvedRequiredCount = requiredDocs.filter(d => approvedDocs.includes(d.id)).length;
            setRequiredDocsPercent(Math.round((approvedRequiredCount / requiredDocs.length) * 100));
          } else {
            setRequiredDocsPercent(100); // No required docs = 100% complete
          }

          // Fallback: if no name in profil_curier, use the users collection
          if (!profileName && userData.nume) {
            setUserNume(userData.nume);
          }
        } else {
          setHasNoServices(true);
          setRequiredDocsPercent(0); // No services = show badge
        }

        setVerificationData({
          isVerified,
          approvedDocuments: approvedDocs,
          pendingDocuments: pendingDocs
        });

        await fetchNewOrdersCount(activeServices);
      } catch (error) {
        logError(error, 'Error fetching curier user data');
      }
    };

    fetchUserData();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  return {
    hasNoServices,
    hasNoProfile,
    profileCompletionPercent,
    requiredDocsPercent,
    userNume,
    newOrdersCount,
    verificationData,
  };
}
