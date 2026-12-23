import { create } from 'zustand';
import { crmApi } from '../services/api';
import type {
  AuthUser,
  PasswordResetRecord,
  StoredUserRecord,
  UserRole,
} from '../types/auth';
import { createDummyJwt, decodeDummyJwt, isJwtValid } from '../utils/jwt';

const USERS_STORAGE_KEY = 'salespulse_auth_users';
const TOKEN_STORAGE_KEY = 'salespulse_auth_token';
const REMEMBER_EMAIL_KEY = 'salespulse_remembered_email';
const RESET_STORAGE_KEY = 'salespulse_password_resets';

// Simple deterministic hash for Phase 1 local demo (never used in production backend)
const hashPassword = (raw: string): string => `sp_hash_${btoa(unescape(encodeURIComponent(raw)))}`;

const seedDemoUsers = (): StoredUserRecord[] => [
  {
    id: 'usr-admin-1',
    name: 'Riya Sharma',
    company: 'SalesPulse Demo Team',
    email: 'admin@salespulse.demo',
    role: 'Admin',
    passwordHash: hashPassword('Password123!'),
    createdAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'usr-mgr-1',
    name: 'Kabir Verma',
    company: 'SalesPulse Demo Team',
    email: 'manager@salespulse.demo',
    role: 'Sales Manager',
    passwordHash: hashPassword('Password123!'),
    createdAt: '2026-01-12T09:00:00.000Z',
  },
  {
    id: 'usr-exec-1',
    name: 'Ananya Rao',
    company: 'SalesPulse Demo Team',
    email: 'exec@salespulse.demo',
    role: 'Sales Executive',
    passwordHash: hashPassword('Password123!'),
    createdAt: '2026-01-15T09:00:00.000Z',
  },
];

const getStoredUsers = (): StoredUserRecord[] => {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      const seeded = seedDemoUsers();
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw) as StoredUserRecord[];
  } catch {
    return seedDemoUsers();
  }
};

const saveStoredUsers = (users: StoredUserRecord[]) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

const readActiveToken = (): string | null => {
  const localToken = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (localToken && isJwtValid(localToken)) return localToken;
  if (localToken) localStorage.removeItem(TOKEN_STORAGE_KEY);

  const sessionToken = sessionStorage.getItem(TOKEN_STORAGE_KEY);
  if (sessionToken && isJwtValid(sessionToken)) return sessionToken;
  if (sessionToken) sessionStorage.removeItem(TOKEN_STORAGE_KEY);

  return null;
};

const hydrateInitialAuth = (): { token: string | null; user: AuthUser | null } => {
  const token = readActiveToken();
  if (!token) return { token: null, user: null };
  const payload = decodeDummyJwt(token);
  if (!payload) return { token: null, user: null };

  const users = getStoredUsers();
  const matched = users.find((u) => u.id === payload.sub);
  if (matched) {
    const { passwordHash: _, ...safeUser } = matched;
    return { token, user: safeUser };
  }

  return {
    token,
    user: {
      id: payload.sub,
      name: payload.name,
      company: payload.company,
      email: payload.email,
      role: payload.role,
      createdAt: new Date(payload.iat * 1000).toISOString(),
    },
  };
};

interface LoginInput {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface RegisterInput {
  name: string;
  company: string;
  email: string;
  password: string;
  role: UserRole;
  rememberMe?: boolean;
}

interface AuthResult {
  ok: boolean;
  error?: string;
  resetToken?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  rememberedEmail: string;
  login: (input: LoginInput) => Promise<AuthResult>;
  register: (input: RegisterInput) => Promise<AuthResult>;
  logout: () => void;
  requestPasswordReset: (email: string) => AuthResult;
  resetPassword: (token: string, newPassword: string) => AuthResult;
}

const initial = hydrateInitialAuth();

export const useAuthStore = create<AuthState>((set) => ({
  user: initial.user,
  token: initial.token,
  isAuthenticated: Boolean(initial.token && initial.user),
  rememberedEmail: localStorage.getItem(REMEMBER_EMAIL_KEY) || '',

  login: async ({ email, password, rememberMe }) => {
    const normalizedEmail = email.trim().toLowerCase();

    try {
      const res = await crmApi.auth.login({ email: normalizedEmail, password, rememberMe });
      const apiUser = res.user as unknown as AuthUser;
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      if (rememberMe) {
        localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
        localStorage.setItem(REMEMBER_EMAIL_KEY, normalizedEmail);
      } else {
        sessionStorage.setItem(TOKEN_STORAGE_KEY, res.token);
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }
      set({
        user: apiUser,
        token: res.token,
        isAuthenticated: true,
        rememberedEmail: rememberMe ? normalizedEmail : '',
      });
      return { ok: true };
    } catch (err) {
      if (err instanceof Error && !err.message.includes('Failed to fetch')) {
        return { ok: false, error: err.message };
      }
    }

    const users = getStoredUsers();
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!found || found.passwordHash !== hashPassword(password)) {
      return { ok: false, error: 'Invalid email or password.' };
    }

    const { passwordHash: _, ...safeUser } = found;
    const token = createDummyJwt(safeUser, rememberMe);

    localStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);

    if (rememberMe) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      localStorage.setItem(REMEMBER_EMAIL_KEY, normalizedEmail);
    } else {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      localStorage.removeItem(REMEMBER_EMAIL_KEY);
    }

    set({
      user: safeUser,
      token,
      isAuthenticated: true,
      rememberedEmail: rememberMe ? normalizedEmail : '',
    });

    return { ok: true };
  },

  register: async ({ name, company, email, password, role, rememberMe = true }) => {
    const normalizedEmail = email.trim().toLowerCase();

    try {
      const res = await crmApi.auth.register({
        name: name.trim(),
        company: company.trim(),
        email: normalizedEmail,
        password,
        role,
        rememberMe,
      });
      const apiUser = res.user as unknown as AuthUser;
      if (rememberMe) {
        localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
        localStorage.setItem(REMEMBER_EMAIL_KEY, normalizedEmail);
      } else {
        sessionStorage.setItem(TOKEN_STORAGE_KEY, res.token);
      }
      set({
        user: apiUser,
        token: res.token,
        isAuthenticated: true,
        rememberedEmail: rememberMe ? normalizedEmail : '',
      });
      return { ok: true };
    } catch (err) {
      if (err instanceof Error && !err.message.includes('Failed to fetch')) {
        return { ok: false, error: err.message };
      }
    }

    const users = getStoredUsers();

    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const newRecord: StoredUserRecord = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      company: company.trim(),
      email: normalizedEmail,
      role,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    saveStoredUsers([newRecord, ...users]);

    const { passwordHash: _, ...safeUser } = newRecord;
    const token = createDummyJwt(safeUser, rememberMe);

    if (rememberMe) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      localStorage.setItem(REMEMBER_EMAIL_KEY, normalizedEmail);
    } else {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    }

    set({
      user: safeUser,
      token,
      isAuthenticated: true,
      rememberedEmail: rememberMe ? normalizedEmail : '',
    });

    return { ok: true };
  },

  logout: () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },

  requestPasswordReset: (email) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = getStoredUsers();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);

    if (!exists) {
      return { ok: false, error: 'No account found with that email address.' };
    }

    const resetToken = `rst_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
    const record: PasswordResetRecord = {
      email: normalizedEmail,
      token: resetToken,
      expiresAt: Date.now() + 15 * 60 * 1000, // 15 minutes
    };

    const existing: PasswordResetRecord[] = JSON.parse(
      localStorage.getItem(RESET_STORAGE_KEY) || '[]'
    );
    const filtered = existing.filter((r) => r.email !== normalizedEmail);
    localStorage.setItem(RESET_STORAGE_KEY, JSON.stringify([record, ...filtered]));

    return { ok: true, resetToken };
  },

  resetPassword: (token, newPassword) => {
    const records: PasswordResetRecord[] = JSON.parse(
      localStorage.getItem(RESET_STORAGE_KEY) || '[]'
    );
    const match = records.find((r) => r.token === token && r.expiresAt > Date.now());

    if (!match) {
      return { ok: false, error: 'This reset link is invalid or has expired.' };
    }

    const users = getStoredUsers();
    const updated = users.map((u) =>
      u.email.toLowerCase() === match.email
        ? { ...u, passwordHash: hashPassword(newPassword) }
        : u
    );
    saveStoredUsers(updated);

    const remaining = records.filter((r) => r.token !== token);
    localStorage.setItem(RESET_STORAGE_KEY, JSON.stringify(remaining));

    return { ok: true };
  },
}));
