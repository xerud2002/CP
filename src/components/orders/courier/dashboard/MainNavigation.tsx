'use client';

import { memo } from 'react';
import Link from 'next/link';
import { UserIcon, BoxIcon, CheckCircleIcon, ChatIcon } from '@/components/icons/DashboardIcons';

// Navigation tiles for main menu
interface NavTile {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
  badgeKey?: 'services' | 'profile' | 'verification';
}

const mainNavTiles: NavTile[] = [
  {
    href: '/dashboard/curier/comenzi',
    icon: BoxIcon,
    title: 'Comenzi',
    description: 'Oferte comenzi',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10 hover:bg-orange-500/20',
    borderColor: 'border-orange-500/20 hover:border-orange-500/40',
  },
  {
    href: '/dashboard/curier/verificare',
    icon: CheckCircleIcon,
    title: 'Verificare',
    description: 'Documente și verificare',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10 hover:bg-emerald-500/20',
    borderColor: 'border-emerald-500/20 hover:border-emerald-500/40',
    badgeKey: 'verification',
  },
  {
    href: '/dashboard/curier/profil',
    icon: UserIcon,
    title: 'Profil',
    description: 'Setările contului',
    color: 'text-pink-400',
    bgColor: 'bg-pink-500/10 hover:bg-pink-500/20',
    borderColor: 'border-pink-500/20 hover:border-pink-500/40',
    badgeKey: 'profile',
  },
  {
    href: '/dashboard/curier/suport',
    icon: ChatIcon,
    title: 'Suport',
    description: 'Ajutor 24/7',
    color: 'text-violet-400',
    bgColor: 'bg-violet-500/10 hover:bg-violet-500/20',
    borderColor: 'border-violet-500/20 hover:border-violet-500/40',
  },
];

// Main Navigation Grid
const MainNavigation = memo(function MainNavigation({ badges, newOrdersCount, profilePercent, verificationPercent }: { badges: Record<string, boolean>; newOrdersCount: number; profilePercent: number; verificationPercent: number }) {
  // Color mappings for hover gradients
  const gradientMap: Record<string, string> = {
    'text-orange-400': 'from-orange-500/20 to-amber-500/20',
    'text-amber-400': 'from-amber-500/20 to-yellow-500/20',
    'text-purple-400': 'from-purple-500/20 to-pink-500/20',
    'text-blue-400': 'from-blue-500/20 to-cyan-500/20',
    'text-emerald-400': 'from-emerald-500/20 to-green-500/20',
    'text-pink-400': 'from-pink-500/20 to-rose-500/20',
  };
  
  const borderColorMap: Record<string, string> = {
    'text-orange-400': 'border-orange-500/30 hover:border-orange-400/50',
    'text-amber-400': 'border-amber-500/30 hover:border-amber-400/50',
    'text-purple-400': 'border-purple-500/30 hover:border-purple-400/50',
    'text-blue-400': 'border-blue-500/30 hover:border-blue-400/50',
    'text-emerald-400': 'border-emerald-500/30 hover:border-emerald-400/50',
    'text-pink-400': 'border-pink-500/30 hover:border-pink-400/50',
  };
  
  const iconBgMap: Record<string, string> = {
    'text-orange-400': 'bg-orange-500/20',
    'text-amber-400': 'bg-amber-500/20',
    'text-purple-400': 'bg-purple-500/20',
    'text-blue-400': 'bg-blue-500/20',
    'text-emerald-400': 'bg-emerald-500/20',
    'text-pink-400': 'bg-pink-500/20',
  };

  return (
    <section>
      <h2 className="text-xs sm:text-sm font-medium text-gray-400 uppercase tracking-wide mb-2 sm:mb-3">Meniu rapid</h2>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
        {mainNavTiles.map((tile) => {
          const needsAttention = tile.badgeKey && badges[tile.badgeKey];
          const isComenziCard = tile.href === '/dashboard/curier/comenzi';
          const hasNewOrders = isComenziCard && newOrdersCount > 0;
          const gradient = gradientMap[tile.color] || 'from-slate-500/20 to-slate-500/20';
          const borderColor = borderColorMap[tile.color] || 'border-white/10 hover:border-white/20';
          const iconBg = iconBgMap[tile.color] || 'bg-slate-500/20';
          
          return (
            <Link
              key={tile.href}
              href={tile.href}
              className={`group relative bg-linear-to-br from-slate-800/90 via-slate-850/85 to-slate-900/90 backdrop-blur-xl rounded-xl border ${borderColor} p-3 sm:p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:scale-95`}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-linear-to-br ${gradient} opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300`}></div>
              
              {/* New Orders Badge - only for Comenzi card */}
              {hasNewOrders && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 sm:h-6 sm:w-6 z-10">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 sm:h-6 sm:w-6 bg-orange-500 items-center justify-center border-2 border-slate-900">
                    <span className="text-[10px] sm:text-xs font-bold text-white">{newOrdersCount}</span>
                  </span>
                </span>
              )}
              
              {/* Setup Badge indicator - for other cards */}
              {!isComenziCard && needsAttention && (
                <span className="absolute -top-1.5 -right-1.5 flex z-10">
                  {tile.badgeKey === 'profile' ? (
                    // Profile completion badge with percentage
                    <>
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-6 w-6 sm:h-7 sm:w-7 bg-orange-500 items-center justify-center border-2 border-slate-900">
                        <span className="text-[8px] sm:text-[10px] font-bold text-white">{profilePercent}%</span>
                      </span>
                    </>
                  ) : tile.badgeKey === 'verification' ? (
                    // Verification documents badge with percentage
                    <>
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-6 w-6 sm:h-7 sm:w-7 bg-emerald-500 items-center justify-center border-2 border-slate-900">
                        <span className="text-[8px] sm:text-[10px] font-bold text-white">{verificationPercent}%</span>
                      </span>
                    </>
                  ) : (
                    // Default badge with !
                    <>
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 sm:h-5 sm:w-5 bg-orange-500 items-center justify-center">
                        <span className="text-[7px] sm:text-[10px] font-bold text-white">!</span>
                      </span>
                    </>
                  )}
                </span>
              )}
              
              <div className="relative">
                <div className={`w-9 h-9 sm:w-10 sm:h-10 ${iconBg} rounded-lg flex items-center justify-center mb-2`}>
                  <tile.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${tile.color}`} />
                </div>
                <h3 className="text-white font-semibold text-xs sm:text-sm mb-0.5">{tile.title}</h3>
                <p className="text-gray-400 text-[10px] sm:text-xs truncate">{tile.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
});

export default MainNavigation;
