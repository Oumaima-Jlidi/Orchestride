import { create } from 'zustand';
import type { User, UserRole, PlanType } from '@/data/mock';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginOAuth: (provider: 'github' | 'google') => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: {
    id: '1',
    name: 'Alice Martin',
    email: 'alice@orchestride.dev',
    role: 'SUPER_ADMIN' as UserRole,
    plan: 'PRO' as PlanType,
    status: 'active' as const,
    createdAt: '2024-01-15',
    lastLogin: '2025-03-22',
  },
  token: 'mock-jwt-token',
  isAuthenticated: true,
  isLoading: false,
  login: async (email: string, _password: string) => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 800));
    set({
      user: { id: '1', name: 'Alice Martin', email, role: 'SUPER_ADMIN', plan: 'PRO', status: 'active', createdAt: '2024-01-15', lastLogin: new Date().toISOString() },
      token: 'mock-jwt-token',
      isAuthenticated: true,
      isLoading: false,
    });
  },
  loginOAuth: async (_provider) => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 1000));
    set({
      user: { id: '1', name: 'Alice Martin', email: 'alice@orchestride.dev', role: 'SUPER_ADMIN', plan: 'PRO', status: 'active', createdAt: '2024-01-15', lastLogin: new Date().toISOString() },
      token: 'mock-jwt-token',
      isAuthenticated: true,
      isLoading: false,
    });
  },
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
  refreshToken: async () => {
    await new Promise(r => setTimeout(r, 300));
    set({ token: 'refreshed-mock-jwt-token' });
  },
}));
