// Admin Component Types
import { User, Order } from '@/types';

// Re-export for convenience
export type { User, Order };

export interface StatItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  color: string;
  bgColor: string;
}

// Server-side aggregate counters (getCountFromServer) for the admin dashboard
export interface AdminCounts {
  usersTotal: number;
  clients: number;
  couriers: number;
  ordersTotal: number;
  ordersByStatus: Record<'noua' | 'in_lucru' | 'livrata' | 'anulata', number>;
  pendingDocuments: number;
}

// Detailed order aggregates, loaded on demand for the stats/monetization tabs
export interface AdminOrderStats {
  last7Days: number;
  last30Days: number;
  byService: Record<string, number>;
  byCountry: Record<string, number>;
  deliveredByService: Record<string, number>;
}

export interface TabItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

// Helper Functions
export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bună dimineața';
  if (hour < 18) return 'Bună ziua';
  return 'Bună seara';
}

// Get display name helper
export function getDisplayName(user: User): string {
  // For couriers, prioritize company name
  if (user.role === 'curier') {
    if (user.firma) return user.firma;
    // Fallback to personal name if no company name
    if (user.nume && user.prenume) return `${user.nume} ${user.prenume}`;
    if (user.nume) return user.nume;
    if (user.displayName) return user.displayName;
    return 'Curier';
  }
  
  // For clients and admins, use personal name
  if (user.nume && user.prenume) {
    return `${user.nume} ${user.prenume}`;
  }
  if (user.nume) return user.nume;
  if (user.prenume) return user.prenume;
  if (user.displayName) return user.displayName;
  // Return role-based default name
  if (user.role === 'admin') return 'Administrator';
  return 'Client';
}

// Format user date helper
export function formatUserDate(createdAt: Date | string | { seconds: number } | undefined): string | null {
  if (!createdAt) return null;
  try {
    let date: Date;
    if (typeof createdAt === 'object' && 'seconds' in createdAt) {
      date = new Date(createdAt.seconds * 1000);
    } else if (typeof createdAt === 'string') {
      date = new Date(createdAt);
    } else {
      date = createdAt as Date;
    }
    return date.toLocaleDateString('ro-RO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return null;
  }
}
