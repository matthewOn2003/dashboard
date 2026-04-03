import { create } from 'zustand';

interface TaskState {
  searchQuery: string;
  filterStatus: 'all' | 'pending' | 'completed';
  // Actions
  setSearchQuery: (query: string) => void;
  setFilterStatus: (status: 'all' | 'pending' | 'completed') => void;
  resetFilters: () => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  searchQuery: '',
  filterStatus: 'all',
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setFilterStatus: (status) => set({ filterStatus: status }),
  
  resetFilters: () => set({ searchQuery: '', filterStatus: 'all' }),
}));