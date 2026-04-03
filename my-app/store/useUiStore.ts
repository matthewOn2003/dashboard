import { create } from 'zustand';

interface UiState {
  isSidebarOpen: boolean;
  isDarkMode: boolean;
  // Actions
  toggleSidebar: () => void;
  setSidebar: (open: boolean) => void;
  toggleDarkMode: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  isSidebarOpen: true,
  isDarkMode: false,
  
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  
  setSidebar: (open) => set({ isSidebarOpen: open }),
  
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));