'use client';

import { useEffect } from 'react';

const MAX_REPORTS_PER_PAGE = 5;

// Sends uncaught browser errors to /api/client-errors (logged by pm2 on the server).
export default function ErrorReporter() {
  useEffect(() => {
    let sent = 0;
    const report = (message: string, source?: string, stack?: string) => {
      if (sent >= MAX_REPORTS_PER_PAGE || !message) return;
      sent++;
      const payload = JSON.stringify({ message, source, stack, url: window.location.pathname });
      if (!navigator.sendBeacon?.('/api/client-errors', new Blob([payload], { type: 'application/json' }))) {
        fetch('/api/client-errors', { method: 'POST', body: payload, keepalive: true, headers: { 'Content-Type': 'application/json' } }).catch(() => {});
      }
    };
    const onError = (event: ErrorEvent) => {
      // Ignore errors from browser extensions and third-party scripts
      if (event.filename && !event.filename.startsWith(window.location.origin)) return;
      report(event.message, event.filename, event.error?.stack);
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      report(reason instanceof Error ? reason.message : String(reason), 'unhandledrejection', reason?.stack);
    };
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  return null;
}
