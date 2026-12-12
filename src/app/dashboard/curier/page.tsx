'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState, lazy, Suspense, useCallback } from 'react';
import { useUserActivity } from '@/hooks/useUserActivity';
import { useAdminMessages } from '@/hooks/useAdminMessages';
import { useCourierDashboardData } from '@/hooks/courier/useCourierDashboardData';
import { useCourierRecentMessages } from '@/hooks/courier/useCourierRecentMessages';
import CourierChatModal from '@/components/orders/CourierChatModal';
import DashboardHeader from '@/components/orders/courier/dashboard/DashboardHeader';
import WelcomeSection from '@/components/orders/courier/dashboard/WelcomeSection';
import SetupProgress from '@/components/orders/courier/dashboard/SetupProgress';
import MainNavigation from '@/components/orders/courier/dashboard/MainNavigation';
import RecentActivity from '@/components/orders/courier/dashboard/RecentActivity';
import OnboardingModal from '@/components/orders/courier/dashboard/OnboardingModal';
import { AdminMessagesListModal, AdminMessageModal } from '@/components/admin';
import { User } from '@/types';

// Lazy load below-fold components
const HelpCard = lazy(() => import('@/components/HelpCard'));

// ============================================
// MAIN COMPONENT
// ============================================
export default function CurierDashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const {
    hasNoServices,
    hasNoProfile,
    profileCompletionPercent,
    requiredDocsPercent,
    userNume,
    newOrdersCount,
    verificationData,
  } = useCourierDashboardData(user?.uid);
  const { recentMessages, unreadCount } = useCourierRecentMessages(user?.uid);
  const [showOnboarding, setShowOnboarding] = useState(false);
  // isNewCourier tracks if this is the courier's first visit
  const [, setIsNewCourier] = useState(false);
  const [showAdminMessages, setShowAdminMessages] = useState(false);
  const [selectedAdminUser, setSelectedAdminUser] = useState<User | null>(null);
  const [selectedChatOrder, setSelectedChatOrder] = useState<{ orderId: string; orderNumber?: string; clientId: string; clientName: string } | null>(null);

  // Track admin messages
  const { unreadCount: adminUnreadCount } = useAdminMessages();

  // Check if this is a new courier (first visit)
  useEffect(() => {
    if (user) {
      const onboardingKey = `curier_onboarding_${user.uid}`;
      const hasSeenOnboarding = localStorage.getItem(onboardingKey);
      if (!hasSeenOnboarding) {
        setIsNewCourier(true);
        setShowOnboarding(true);
      }
    }
  }, [user]);

  const handleCloseOnboarding = useCallback(() => {
    if (user) {
      const onboardingKey = `curier_onboarding_${user.uid}`;
      localStorage.setItem(onboardingKey, 'true');
    }
    setShowOnboarding(false);
    setIsNewCourier(false);
  }, [user]);

  const handleOpenOnboarding = useCallback(() => {
    setShowOnboarding(true);
  }, []);

  // Track user activity for online status
  useUserActivity(user?.uid);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'curier')) {
      router.push('/login?role=curier');
    }
  }, [user, loading, router]);

  const handleLogout = useCallback(async () => {
    await logout();
    router.push('/');
  }, [logout, router]);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mb-4" />
          <p className="text-gray-400">Se încarcă...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  // Extract first name: prioritize Firestore 'nume', then displayName, then email prefix
  const getFirstName = () => {
    // First check Firestore 'nume' field (from profile)
    if (userNume) {
      const firstName = userNume.split(' ')[0];
      return firstName || 'Curier';
    }
    // Then check Firebase Auth displayName
    if (user.displayName) {
      const firstName = user.displayName.split(' ')[0];
      return firstName || 'Curier';
    }
    // Fallback to email prefix or 'Curier'
    if (user.email) {
      return user.email.split('@')[0];
    }
    return 'Curier';
  };
  const userName = getFirstName();

  // Calculate setup progress based on actual completion state (only 2 active steps: Profile & Services)
  const completedStepsCount = [!hasNoProfile, !hasNoServices].filter(Boolean).length;
  const setupComplete = completedStepsCount === 2;

  // Badges for quick menu (only active features)
  // Show profile badge if profile is not 100% complete
  // Show verification badge if required documents are not 100% approved
  const menuBadges = {
    services: hasNoServices,
    profile: profileCompletionPercent < 100,
    verification: requiredDocsPercent < 100,
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <DashboardHeader 
        adminUnreadCount={adminUnreadCount}
        onLogout={handleLogout}
        onBellClick={() => setShowAdminMessages(true)}
        onGuideClick={handleOpenOnboarding}
      />

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 py-3 sm:py-6 space-y-3 sm:space-y-6">
        {/* Welcome Section */}
        <WelcomeSection userName={userName} hasNewOrders={false} verificationData={verificationData} />

        {/* Setup Progress - Only 2 steps: Profile and Services (Zones/Calendar disabled) */}
        <SetupProgress setupComplete={setupComplete} completedSteps={completedStepsCount} totalSteps={2} />

        {/* Main Navigation - Quick access to all sections */}
        <MainNavigation badges={menuBadges} newOrdersCount={newOrdersCount} profilePercent={profileCompletionPercent} verificationPercent={requiredDocsPercent} />

        {/* Recent Activity */}
        <RecentActivity 
          recentMessages={recentMessages} 
          unreadCount={unreadCount}
          onMessageClick={(orderId, orderNumber, clientId, clientName) => {
            setSelectedChatOrder({ orderId, orderNumber, clientId, clientName });
          }}
          onAdminMessageClick={() => {
            setShowAdminMessages(true);
          }}
        />

        {/* Help Card - Lazy loaded */}
        <Suspense fallback={null}>
          <HelpCard />
        </Suspense>
      </main>

      {/* Modals */}
      {showOnboarding && <OnboardingModal onClose={handleCloseOnboarding} />}
      {showAdminMessages && <AdminMessagesListModal onClose={() => setShowAdminMessages(false)} onSelectUser={(user) => { setSelectedAdminUser(user); setShowAdminMessages(false); }} />}
      {selectedAdminUser && <AdminMessageModal user={selectedAdminUser} onClose={() => setSelectedAdminUser(null)} />}
      {selectedChatOrder && (
        <CourierChatModal
          orderId={selectedChatOrder.orderId}
          orderNumber={selectedChatOrder.orderNumber}
          clientId={selectedChatOrder.clientId}
          clientName={selectedChatOrder.clientName}
          onClose={() => setSelectedChatOrder(null)}
        />
      )}
    </div>
  );
}


