/**
 * Toast notification utilities using Sonner
 * Provides consistent toast notifications across the application
 */

import { toast } from 'sonner';
import { getErrorMessage } from './errorMessages';

/**
 * Success toast notification
 */
export const showSuccess = (message: string) => {
  toast.success(message, {
    duration: 3000,
  });
};

/**
 * Error toast notification
 * Automatically converts error objects to user-friendly messages
 */
export const showError = (error: unknown) => {
  const message = getErrorMessage(error);
  toast.error(message, {
    duration: 5000,
  });
};

/**
 * Info toast notification
 */
export const showInfo = (message: string) => {
  toast.info(message, {
    duration: 3000,
  });
};

/**
 * Warning toast notification
 */
export const showWarning = (message: string) => {
  toast.warning(message, {
    duration: 4000,
  });
};
