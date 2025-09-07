// auth.store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '../../type/feature/user/user';

interface AuthState {
  token: string | null;
  user: User | null;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  clearAuth: () => void;
  reload: () => void;
}

;
const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setToken: (token) => set({ token }),
      setUser: (user) => set({ user }),
      clearAuth: () => set({ token: null, user: null }),
      reload: () => {},
    }),
    {
      name: 'auth-storage', // Nombre único para el localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useAuthStore;
