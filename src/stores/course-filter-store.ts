import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ViewMode = 'grid' | 'table';
export type SortField = 'name' | 'createdAt';
export type SortOrder = 'asc' | 'desc';

interface CourseFilterState {
  // Search
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  
  // Sort
  sortField: SortField;
  sortOrder: SortOrder;
  setSortField: (field: SortField) => void;
  setSortOrder: (order: SortOrder) => void;
  toggleSortOrder: () => void;
  
  // View Mode
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  
  // Pagination for Table View
  currentPage: number;
  itemsPerPage: number;
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  
  // Infinite Scroll for Grid View
  loadedItemsCount: number;
  setLoadedItemsCount: (count: number) => void;
  resetLoadedItems: () => void;
  
  // Reset all filters
  resetFilters: () => void;
}

const initialState = {
  searchTerm: '',
  sortField: 'createdAt' as SortField,
  sortOrder: 'desc' as SortOrder,
  viewMode: 'grid' as ViewMode,
  currentPage: 1,
  itemsPerPage: 9,
  loadedItemsCount: 9,
};

export const useCourseFilterStore = create<CourseFilterState>()(
  persist(
    (set) => ({
      ...initialState,
      
      setSearchTerm: (term) => set({ searchTerm: term, currentPage: 1 }),
      
      setSortField: (field) => set({ sortField: field, currentPage: 1 }),
      
      setSortOrder: (order) => set({ sortOrder: order, currentPage: 1 }),
      
      toggleSortOrder: () =>
        set((state) => ({
          sortOrder: state.sortOrder === 'asc' ? 'desc' : 'asc',
          currentPage: 1,
        })),
      
      setViewMode: (mode) =>
        set({
          viewMode: mode,
          currentPage: 1,
          loadedItemsCount: initialState.loadedItemsCount,
        }),
      
      setCurrentPage: (page) => set({ currentPage: page }),
      
      setItemsPerPage: (items) => set({ itemsPerPage: items, currentPage: 1 }),
      
      setLoadedItemsCount: (count) => set({ loadedItemsCount: count }),
      
      resetLoadedItems: () => set({ loadedItemsCount: initialState.loadedItemsCount }),
      
      resetFilters: () => set(initialState),
    }),
    {
      name: 'course-filter-storage',
      partialize: (state) => ({
        searchTerm: state.searchTerm,
        sortField: state.sortField,
        sortOrder: state.sortOrder,
        viewMode: state.viewMode,
        itemsPerPage: state.itemsPerPage,
      }),
    }
  )
);
