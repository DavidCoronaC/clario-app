import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { storage } from '@utils/storage';
import type { User } from '@types/index';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  isLocalMode: boolean; // true = usa la app sin cuenta

  setUser: (user: User) => void;
  setToken: (token: string) => void;
  setLocalMode: (value: boolean) => void;
  logout: () => void;
}

// Adapter de MMKV para Zustand persist
const mmkvStorage = {
  getItem: (key: string) => storage.get<string>(key),
  setItem: (key: string, value: string) => storage.set(key, value),
  removeItem: (key: string) => storage.delete(key),
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isEmailVerified: false,
      isLocalMode: false,

      setUser: (user) =>
        set({ user, isAuthenticated: true, isEmailVerified: user.isEmailVerified }),

      setToken: (token) => {
        storage.setToken(token);
        set({ token });
      },

      setLocalMode: (value) => set({ isLocalMode: value }),

      logout: () => {
        storage.removeToken();
        storage.removeUser();
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isEmailVerified: false,
          isLocalMode: false,
        });
      },
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
