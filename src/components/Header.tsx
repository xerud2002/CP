'use client';

import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { logError } from '@/lib/errorMessages';

const navigation = [
  { name: 'Servicii', href: '/servicii' },
  { name: 'Rute', href: '/transport' },
  { name: 'Ghid', href: '/ghid' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      logError(error, 'Logout');
    }
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/80 bg-slate-900/95 text-white shadow-sm shadow-black/20 backdrop-blur">
      <nav aria-label="Navigare principală" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/img/logo2.png"
            alt="Curierul Perfect"
            width={42}
            height={42}
            priority
            className="size-10 object-contain"
          />
          <span className="text-base font-bold tracking-tight text-white sm:text-lg">Curierul Perfect</span>
        </Link>

        <div className="hidden items-center gap-8 sm:flex">
          {navigation.map((item) => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-semibold transition-colors ${
                  active ? 'text-orange-300' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          {!user ? (
            <>
              <Link
                href="/login?role=client"
                className="rounded-md px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800/40 hover:text-white"
              >
                Intră ca client
              </Link>
              <Link
                href="/login?role=curier"
                className="rounded-md bg-orange-700 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
              >
                Devino partener
              </Link>
            </>
          ) : (
            <>
              <Link
                href={`/dashboard/${user.role}`}
                className="rounded-md px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800/40 hover:text-white"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md border border-slate-600 px-3.5 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800/40"
              >
                Ieșire
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-200 hover:bg-slate-700 sm:hidden"
          aria-label="Deschide meniul"
        >
          <Bars3Icon aria-hidden="true" className="size-6" />
        </button>
      </nav>

      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="relative z-50 sm:hidden" aria-label="Navigare">
        <DialogBackdrop className="fixed inset-0 bg-black/60" />
        <DialogPanel className="fixed inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-slate-800 p-6 shadow-xl ring-1 ring-white/10">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5">
              <Image src="/img/logo2.png" alt="Curierul Perfect" width={38} height={38} className="size-9 object-contain" />
              <span className="font-bold text-white">Curierul Perfect</span>
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              className="rounded-md p-2 text-slate-300 hover:bg-slate-700"
              aria-label="Închide meniul"
            >
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="mt-8 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="block rounded-lg px-3 py-3 text-base font-semibold text-slate-100 hover:bg-orange-500/10 hover:text-orange-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="mt-6 border-t border-slate-700 pt-6">
            {!user ? (
              <div className="space-y-3">
                <Link
                  href="/login?role=client"
                  onClick={closeMenu}
                  className="block rounded-md border border-slate-600 px-4 py-3 text-center text-sm font-semibold text-slate-100 hover:bg-slate-800/40"
                >
                  Intră ca client
                </Link>
                <Link
                  href="/login?role=curier"
                  onClick={closeMenu}
                  className="block rounded-md bg-orange-700 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-orange-800"
                >
                  Devino partener
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <Link
                  href={`/dashboard/${user.role}`}
                  onClick={closeMenu}
                  className="block rounded-md bg-orange-700 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-orange-800"
                >
                  Deschide dashboardul
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    void handleLogout();
                  }}
                  className="block w-full rounded-md border border-slate-600 px-4 py-3 text-center text-sm font-semibold text-slate-100 hover:bg-slate-800/40"
                >
                  Ieșire
                </button>
              </div>
            )}
          </div>

          <a
            href="https://wa.me/447880312621"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-6 block text-center text-sm font-semibold text-green-300 hover:text-green-200"
          >
            Contactează-ne pe WhatsApp
          </a>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
