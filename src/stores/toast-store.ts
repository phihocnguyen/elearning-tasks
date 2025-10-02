// stores/useToastStore.ts
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export type ToastSeverity = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  severity: ToastSeverity;
  duration?: number;
  open: boolean;
}

interface ToastState {
  toasts: Toast[];
  showToast: (message: string, severity?: ToastSeverity, duration?: number) => string;
  hideToast: (id: string) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

export const toastStore = create<ToastState>()(
  devtools(
    (set, get) => ({
      toasts: [],
      
      showToast: (message: string, severity: ToastSeverity = 'info', duration: number = 6000) => {
        const id = Math.random().toString(36).substring(2, 11);
        const newToast: Toast = {
          id,
          message,
          severity,
          duration,
          open: true,
        };

        set((state) => ({
          toasts: [...state.toasts, newToast],
        }));

        if (duration > 0) {
          setTimeout(() => {
            get().hideToast(id);
          }, duration);
        }

        return id;
      },

      hideToast: (id: string) => {
        set((state) => ({
          toasts: state.toasts.map((toast) =>
            toast.id === id ? { ...toast, open: false } : toast
          ),
        }));

        setTimeout(() => {
          get().removeToast(id);
        }, 300);
      },

      removeToast: (id: string) => {
        set((state) => ({
          toasts: state.toasts.filter((toast) => toast.id !== id),
        }));
      },

      clearToasts: () => {
        set({ toasts: [] });
      },
    }),
    {
      name: 'toast-store',
    }
  )
);