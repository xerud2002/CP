'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import { logError } from '@/lib/errorMessages';
import { useState, useEffect } from 'react';

export default function Header() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      logError(error, 'Logout');
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-slate-900/95 backdrop-blur-xl shadow-lg shadow-black/20' 
        : 'bg-transparent backdrop-blur-sm'
    }`}>
      {/* Gradient line */}
      <div className={`h-0.5 bg-linear-to-r from-orange-500 via-emerald-500 to-orange-500 transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}></div>
      
      <div className="max-w-7xl mx-auto flex justify-between items-center px-3 sm:px-4 lg:px-8 h-14 sm:h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group touch-manipulation">
          {/* Logo Image */}
          <div className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 group-hover:scale-105 transition-all">
            <Image 
              src="/img/logo2.png" 
              alt="Curierul Perfect Logo" 
              width={48} 
              height={48} 
              className="w-full h-full object-contain"
              priority
            />
          </div>
          {/* Text */}
          <div className="flex flex-col">
            <span className="text-base sm:text-xl lg:text-2xl font-black tracking-tight leading-none">
              <span className="group-hover:opacity-80 transition-opacity" style={{color: '#FF8C00'}}>CurierulPerfect</span>
            </span>
            <span className="text-[9px] sm:text-[10px] lg:text-xs text-gray-500 font-medium tracking-wider uppercase text-center hidden xs:block">- TRANSPORT EUROPA -</span>
          </div>
        </Link>

        {/* Desktop & Tablet Navigation */}
        <nav className="hidden sm:flex items-center gap-1.5 md:gap-2">
          <Link href="/ghid" className="px-3 py-2 rounded-lg text-sm md:text-base text-gray-300 hover:text-white hover:bg-white/5 transition-colors font-medium">
            Ghid
          </Link>
          <a href="https://wa.me/447880312621" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +44 7880 312621" className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-green-400 hover:bg-white/5 transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.87 9.87 0 0012.04 2zm5.8 14.06c-.24.68-1.42 1.31-1.96 1.39-.5.07-1.14.1-1.84-.12-.42-.13-.97-.31-1.66-.61-2.92-1.26-4.83-4.2-4.97-4.4-.15-.19-1.19-1.58-1.19-3.01 0-1.43.75-2.14 1.02-2.43.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>
            <span>+44 7880 312621</span>
          </a>
          {!user ? (
            <>
              {/* Client Button */}
              <Link 
                href="/login?role=client" 
                className="group/client relative px-3 md:px-5 py-2 md:py-2.5 rounded-lg md:rounded-xl transition-all duration-300 shadow-md hover:shadow-lg touch-manipulation overflow-hidden"
              >
                {/* Gradient background - subtle blue/cyan */}
                <div className="absolute inset-0 bg-linear-to-r from-slate-700 via-slate-600 to-slate-700 group-hover/client:from-cyan-600 group-hover/client:via-blue-600 group-hover/client:to-cyan-600 transition-all duration-300"></div>
                
                {/* Border glow on hover */}
                <div className="absolute inset-0 border border-slate-600/50 group-hover/client:border-cyan-500/50 rounded-lg md:rounded-xl transition-colors"></div>
                
                {/* Subtle glow effect */}
                <div className="absolute -inset-0.5 bg-linear-to-r from-cyan-500 via-blue-500 to-cyan-500 rounded-lg md:rounded-xl blur opacity-0 group-hover/client:opacity-30 transition-opacity"></div>
                
                <span className="relative z-10 flex items-center gap-1.5 md:gap-2 text-sm md:text-base text-gray-100 group-hover/client:text-white transition-colors font-medium">
                  <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Client</span>
                </span>
              </Link>
              
              {/* Partener Button - Primary */}
              <Link 
                href="/login?role=curier" 
                className="group/btn relative px-3 md:px-5 py-2 md:py-2.5 rounded-lg md:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 touch-manipulation overflow-hidden"
              >
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 transition-transform group-hover/btn:scale-110"></div>
                
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 rounded-lg md:rounded-xl blur-md opacity-40 group-hover/btn:opacity-60 transition-opacity"></div>
                
                <span className="relative z-10 flex items-center gap-1.5 md:gap-2 text-sm md:text-base text-white font-medium">
                  <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                  <span>Partener</span>
                </span>
              </Link>
            </>
          ) : (
            <>
              {/* Dashboard Button */}
              <Link 
                href={`/dashboard/${user.role}`}
                className="group px-5 py-2.5 rounded-xl bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-2 text-white font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                  <span>Dashboard</span>
                </span>
              </Link>
              
              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="group px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/50 hover:bg-red-500/10 transition-all duration-300"
              >
                <span className="flex items-center gap-2 text-gray-400 group-hover:text-red-400 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span className="font-medium">Ieșire</span>
                </span>
              </button>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="sm:hidden relative w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all hover:bg-white/10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? '?nchide meniul' : 'Deschide meniul'}
          aria-expanded={mobileMenuOpen}
        >
          <div className="w-5 h-4 relative flex flex-col justify-between">
            <span className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 scale-0' : ''}`}></span>
            <span className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div inert={!mobileMenuOpen} className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <nav className="bg-slate-900/95 backdrop-blur-xl border-t border-white/10 p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Link href="/ghid" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 font-medium hover:bg-white/10">
              Ghid transport
            </Link>
            <a href="https://wa.me/447880312621" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-green-400 font-medium hover:bg-white/10">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.87 9.87 0 0012.04 2zm5.8 14.06c-.24.68-1.42 1.31-1.96 1.39-.5.07-1.14.1-1.84-.12-.42-.13-.97-.31-1.66-.61-2.92-1.26-4.83-4.2-4.97-4.4-.15-.19-1.19-1.58-1.19-3.01 0-1.43.75-2.14 1.02-2.43.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>
              WhatsApp
            </a>
          </div>
          {!user ? (
            <>
              <Link 
                href="/login?role=client" 
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/60 text-gray-200 hover:text-white font-medium transition-all hover:bg-slate-700 hover:border-slate-600 shadow-md"
                onClick={() => setMobileMenuOpen(false)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Intră ca Client
              </Link>
              <Link 
                href="/login?role=curier" 
                className="relative flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl font-medium overflow-hidden"
                onClick={() => setMobileMenuOpen(false)}
              >
                {/* Gradient background */}
                <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500"></div>
                <div className="absolute -inset-1 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 rounded-xl blur opacity-50"></div>
                
                <svg className="relative z-10 w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <span className="relative z-10 text-white">Intră ca Partener</span>
              </Link>
            </>
          ) : (
            <>
              <Link 
                href={`/dashboard/${user.role}`}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-linear-to-r from-green-500 to-green-600 text-white font-medium shadow-lg shadow-green-500/25"
                onClick={() => setMobileMenuOpen(false)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Dashboard
              </Link>
              <button
                onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 font-medium transition-all hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-400"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Ieșire
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}





