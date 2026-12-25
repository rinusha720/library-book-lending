import { create } from 'zustand';
import type { AuthSession } from '../types/auth';

const SESSION_KEY = 'library_demo_auth_session';
const TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour

interface AuthState {
  session: AuthSession | null;
  login: (username: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  isAuthenticated: () => boolean;
}

function loadSavedSession(): AuthSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed.token || parsed.expiresAt < Date.now()) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: loadSavedSession(),

  login: (username, password) => {
    const trimmedUser = username.trim();
    if (trimmedUser.length < 3) {
      return { ok: false, error: 'Username must be at least 3 characters.' };
    }
    if (password.trim().length < 4) {
      return { ok: false, error: 'Password must be at least 4 characters.' };
    }

    const session: AuthSession = {
      token: `demo-token-${btoa(`${trimmedUser}:${Date.now()}`).slice(0, 20)}`,
      user: { username: trimmedUser, role: 'Librarian' },
      expiresAt: Date.now() + TOKEN_TTL_MS,
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    set({ session });
    return { ok: true };
  },

  logout: () => {
    sessionStorage.removeItem(SESSION_KEY);
    set({ session: null });
  },

  isAuthenticated: () => {
    const current = get().session;
    if (!current) return false;
    if (current.expiresAt < Date.now()) {
      sessionStorage.removeItem(SESSION_KEY);
      set({ session: null });
      return false;
    }
    return true;
  },
}));