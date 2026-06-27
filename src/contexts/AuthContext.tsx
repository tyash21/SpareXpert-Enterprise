import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { authService } from '@/services/AuthService';
import { databaseService } from '@/services/DatabaseService';
import { REMEMBER_ME_STORAGE_KEY, SESSION_STORAGE_KEY } from '@/constants/app';
import { AuthContext, type AuthContextValue } from '@/contexts/auth-context';
import type { AuthSession, LoginCredentials } from '@/types/User';

function readStoredSession(): AuthSession | null {
  const rememberRaw = localStorage.getItem(REMEMBER_ME_STORAGE_KEY);
  if (rememberRaw) {
    try {
      return JSON.parse(rememberRaw) as AuthSession;
    } catch {
      localStorage.removeItem(REMEMBER_ME_STORAGE_KEY);
    }
  }

  const sessionRaw = sessionStorage.getItem(SESSION_STORAGE_KEY);
  if (!sessionRaw) {
    return null;
  }

  try {
    return JSON.parse(sessionRaw) as AuthSession;
  } catch {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }
}

function persistSession(session: AuthSession | null, rememberMe = false): void {
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
  localStorage.removeItem(REMEMBER_ME_STORAGE_KEY);

  if (!session) {
    return;
  }

  if (rememberMe) {
    localStorage.setItem(REMEMBER_ME_STORAGE_KEY, JSON.stringify(session));
    return;
  }

  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => readStoredSession());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const storedSession = readStoredSession();

    async function bootstrap() {
      await databaseService.initialize();

      if (!storedSession?.token) {
        if (active) {
          setIsLoading(false);
        }
        return;
      }

      const response = await authService.validateSession(storedSession.token);
      if (!active) {
        return;
      }

      if (response.success && response.data) {
        setSession(response.data);
        persistSession(response.data, Boolean(localStorage.getItem(REMEMBER_ME_STORAGE_KEY)));
      } else {
        setSession(null);
        persistSession(null);
      }

      setIsLoading(false);
    }

    void bootstrap();

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials: LoginCredentials): Promise<string | null> => {
    const response = await authService.login(credentials);
    if (!response.success || !response.data) {
      return response.message;
    }

    setSession(response.data);
    persistSession(response.data, credentials.rememberMe);
    return null;
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    const token = session?.token;
    if (token) {
      await authService.logout(token);
    }
    setSession(null);
    persistSession(null);
  }, [session]);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      isAuthenticated: Boolean(session),
      isLoading,
      login,
      logout,
    }),
    [session, isLoading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
