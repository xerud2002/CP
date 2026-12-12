'use client';

import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'summary',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

// Stack of open dialogs so Escape / focus trap only apply to the topmost one
const openDialogs: HTMLElement[] = [];

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute('inert') && el.getClientRects().length > 0
  );
}

export interface UseDialogOptions {
  /** Lock body scroll while open (skipped automatically if body is already locked). Default: true */
  lockScroll?: boolean;
  /** Trap Tab/Shift+Tab inside the container. Default: true */
  trapFocus?: boolean;
  /** Close on Escape. Default: true */
  closeOnEscape?: boolean;
  /** Move focus into the container on open. Default: true */
  autoFocus?: boolean;
}

/**
 * Accessible dialog behaviour for a modal container:
 * focus-in on open, Tab trap, Escape to close, body scroll lock and focus restore on close.
 *
 * Usage:
 *   const dialogRef = useRef<HTMLDivElement>(null);
 *   useDialog(dialogRef, isOpen, onClose);
 *   <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="title-id">…</div>
 */
export function useDialog<T extends HTMLElement>(
  ref: RefObject<T | null>,
  isOpen: boolean,
  onClose?: () => void,
  options: UseDialogOptions = {}
): void {
  const { lockScroll = true, trapFocus = true, closeOnEscape = true, autoFocus = true } = options;
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const container = ref.current;
    if (!container) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    openDialogs.push(container);

    if (autoFocus && !container.contains(document.activeElement)) {
      const [first] = getFocusable(container);
      if (first) {
        first.focus({ preventScroll: true });
      } else {
        if (!container.hasAttribute('tabindex')) container.setAttribute('tabindex', '-1');
        container.focus({ preventScroll: true });
      }
    }

    const body = document.body;
    const shouldLock = lockScroll && body.style.overflow !== 'hidden';
    const prevOverflow = body.style.overflow;
    if (shouldLock) body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (openDialogs[openDialogs.length - 1] !== container) return;

      if (e.key === 'Escape' && closeOnEscape) {
        if (onCloseRef.current) {
          e.stopPropagation();
          onCloseRef.current();
        }
        return;
      }

      if (e.key !== 'Tab' || !trapFocus) return;
      const focusable = getFocusable(container);
      if (focusable.length === 0) {
        e.preventDefault();
        container.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const outside = !active || !container.contains(active);

      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      const idx = openDialogs.lastIndexOf(container);
      if (idx !== -1) openDialogs.splice(idx, 1);
      if (shouldLock) body.style.overflow = prevOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function' && previouslyFocused.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, ref, lockScroll, trapFocus, closeOnEscape, autoFocus]);
}

export default useDialog;
