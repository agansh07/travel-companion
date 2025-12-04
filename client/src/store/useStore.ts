import { create } from 'zustand';
interface AppState {
  isAuthenticated: boolean;
  user: any;
  login: () => void;
  logout: () => void;
}
export const useStore = create<AppState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: () => set({ isAuthenticated: true, user: { name: "Guest User", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Guest" } }),
  logout: () => set({ isAuthenticated: false, user: null }),
}));