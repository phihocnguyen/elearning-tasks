import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CourseFormData } from '../types';

interface CourseFormState {
  formData: Partial<CourseFormData> | null;
  lastUpdated: number | null;
  
  setFormData: (data: Partial<CourseFormData>) => void;
  clearFormData: () => void;
  getFormData: () => Partial<CourseFormData> | null;
  isFormExpired: () => boolean;
}

const EXPIRATION_TIME = 1 * 60 * 1000;

export const useCourseFormStore = create<CourseFormState>()(
  persist(
    (set, get) => ({
      formData: null,
      lastUpdated: null,
      
      setFormData: (data) =>
        set({
          formData: data,
          lastUpdated: Date.now(),
        }),
      
      clearFormData: () =>
        set({
          formData: null,
          lastUpdated: null,
        }),
      
      getFormData: () => {
        const state = get();
        if (state.isFormExpired()) {
          get().clearFormData();
          return null;
        }
        return state.formData;
      },
      
      isFormExpired: () => {
        const state = get();
        if (!state.lastUpdated) return false;
        
        const timePassed = Date.now() - state.lastUpdated;
        return timePassed > EXPIRATION_TIME;
      },
    }),
    {
      name: 'course-form-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        formData: state.formData,
        lastUpdated: state.lastUpdated,
      }),
    }
  )
);

if (typeof window !== 'undefined') {
  const checkExpiration = () => {
    const state = useCourseFormStore.getState();
    if (state.isFormExpired()) {
      state.clearFormData();
    }
  };
  
  checkExpiration();
  
  setInterval(checkExpiration, 60 * 1000);
}
