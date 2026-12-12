'use client';

import { memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BellIcon, ChatIcon } from '@/components/icons/DashboardIcons';
import type { CourierRecentMessage } from '@/types';

// Recent Activity Component - Shows recent messages
const RecentActivity = memo(function RecentActivity({ 
  recentMessages, 
  unreadCount, 
  onMessageClick, 
  onAdminMessageClick 
}: { 
  recentMessages: CourierRecentMessage[]; 
  unreadCount: number; 
  onMessageClick: (orderId: string, orderNumber: string, clientId: string, clientName: string) => void;
  onAdminMessageClick: () => void;
}) {
  // Format timestamp to relative time
  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Acum';
    if (diffMins < 60) return `${diffMins} min`;
    if (diffHours < 24) return `${diffHours} ore`;
    if (diffDays < 7) return `${diffDays} zile`;
    return date.toLocaleDateString('ro-RO', { day: '2-digit', month: 'short' });
  };

  // Truncate message preview
  const truncateMessage = (msg: string, maxLength: number = 40) => {
    if (msg.length <= maxLength) return msg;
    return msg.substring(0, maxLength).trim() + '...';
  };

  // Format display name: "Prenume N." (handles "prenume.nume", "prenume nume", "prenumeNume")
  const formatDisplayName = (name: string): string => {
    if (!name) return 'Client';
    // Split by dot, space, or camelCase
    let parts = name.split(/[.\s]+/).filter(Boolean);
    if (parts.length === 1) {
      // Try camelCase split
      const camelParts = name.split(/(?=[A-Z])/).filter(Boolean);
      if (camelParts.length >= 2) parts = camelParts;
    }
    if (parts.length >= 2) {
      const firstName = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
      const lastInitial = parts[parts.length - 1].charAt(0).toUpperCase();
      return `${firstName} ${lastInitial}.`;
    }
    // Single word - capitalize
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  return (
    <section className="bg-slate-900/40 backdrop-blur-sm rounded-2xl p-3.5 sm:p-6 border border-white/5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-semibold text-white flex items-center gap-2">
          <div className="relative p-1.5 bg-purple-500/20 rounded-lg">
            <BellIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-orange-500 rounded-full animate-ping" />
            )}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-orange-500 rounded-full" />
            )}
          </div>
          Mesaje recente
          {unreadCount > 0 && (
            <span className="text-[10px] sm:text-xs font-medium text-orange-400 bg-orange-500/20 px-1.5 py-0.5 rounded-full">
              {unreadCount} noi
            </span>
          )}
        </h3>
      </div>
      <div className="space-y-1.5 sm:space-y-2 flex-1 flex flex-col">
        {recentMessages.length === 0 ? (
          <div className="text-center flex-1 flex flex-col items-center justify-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <ChatIcon className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400/50" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm">Niciun mesaj recent</p>
          </div>
        ) : (
          <>
            {recentMessages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => {
                  if (msg.senderRole === 'admin') {
                    onAdminMessageClick();
                  } else {
                    onMessageClick(msg.orderId, String(msg.orderNumber || ''), msg.clientId || '', msg.senderName);
                  }
                }}
                className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl bg-white/5 hover:bg-white/10 active:bg-white/15 transition-colors group w-full text-left"
              >
                <div className="relative shrink-0 mt-0.5">
                  <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden flex items-center justify-center ${
                    !msg.read ? 'bg-orange-500/30' : 'bg-slate-700'
                  }`}>
                    {msg.senderRole === 'admin' ? (
                      <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-purple-500 to-pink-500">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                    ) : (
                      <Image
                        src="/img/default-avatar.svg"
                        alt={formatDisplayName(msg.senderName)}
                        width={32}
                        height={32}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  {!msg.read && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                      <span className={`text-[11px] sm:text-sm font-medium truncate ${!msg.read ? 'text-white' : 'text-gray-300'}`}>
                        {formatDisplayName(msg.senderName)}
                      </span>
                      {msg.unreadCount && msg.unreadCount > 0 && (
                        <span className="text-[9px] sm:text-[10px] font-semibold text-orange-400 bg-orange-500/20 px-1.5 py-0.5 rounded-full shrink-0">
                          {msg.unreadCount}
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] sm:text-xs text-gray-500 shrink-0">
                      {formatTime(msg.createdAt)}
                    </span>
                  </div>
                  <p className={`text-[10px] sm:text-xs truncate ${!msg.read ? 'text-gray-300' : 'text-gray-500'}`}>
                    {msg.orderNumber ? `#CP${msg.orderNumber} · ` : ''}{truncateMessage(msg.message)}
                  </p>
                </div>
                <svg className="w-4 h-4 text-gray-500 group-hover:text-gray-400 shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
            <Link
              href="/dashboard/curier/comenzi"
              className="text-center text-[11px] sm:text-xs text-purple-400 hover:text-purple-300 py-2 transition-colors"
            >
              Vezi toate mesajele →
            </Link>
          </>
        )}
      </div>
    </section>
  );
});

export default RecentActivity;
