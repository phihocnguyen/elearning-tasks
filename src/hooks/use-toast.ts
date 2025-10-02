import { useCallback } from 'react';
import { toastStore } from '../stores';
export const useToast = () => {
  const { showToast, hideToast, clearToasts } = toastStore();

  const success = useCallback((message: string, duration?: number) => {
    return showToast(message, 'success', duration);
  }, [showToast]);

  const error = useCallback((message: string, duration?: number) => {
    return showToast(message, 'error', duration);
  }, [showToast]);

  const warning = useCallback((message: string, duration?: number) => {
    return showToast(message, 'warning', duration);
  }, [showToast]);

  const info = useCallback((message: string, duration?: number) => {
    return showToast(message, 'info', duration);
  }, [showToast]);

  const showLoading = useCallback((message: string) => {
    return showToast(message, 'info', 0);
  }, [showToast]);

  return {
    showToast: useCallback(showToast, [showToast]),
    hideToast: useCallback(hideToast, [hideToast]),
    clearToasts: useCallback(clearToasts, [clearToasts]),
    
    success,
    error,
    warning,
    info,
    
    showLoading,
    
    showSuccess: success,
    showError: error,
    showWarning: warning,
    showInfo: info,
  };
};

export type UseToastReturn = ReturnType<typeof useToast>;