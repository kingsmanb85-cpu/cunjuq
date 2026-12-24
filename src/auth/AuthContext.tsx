import type { User } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getSupabaseClient, isSupabaseConfigured } from '../supabase/client';
import { reserveUsername } from './username';

type AuthContextValue = {
  user: User | null;
  isHydrated: boolean;
  isConfigured: boolean;
  isRecoveryMode: boolean;
  authLinkError: string | null;
  clearAuthLinkError: () => void;
  usernameReservationStatus: 'idle' | 'pending' | 'complete' | 'failed';
  retryUsernameReservation: () => Promise<boolean>;
  register: (input: {
    fullName: string;
    username: string;
    email: string;
    password: string;
  }) => Promise<{ user: User; emailConfirmationRequired: boolean }>;
  login: (email: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<boolean>;
  resetPassword: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isRecoveryMode, setIsRecoveryMode] = useState(false);
  const [authLinkError, setAuthLinkError] = useState<string | null>(null);
  const [usernameReservationStatus, setUsernameReservationStatus] =
    useState<AuthContextValue['usernameReservationStatus']>('idle');
  const isConfigured = isSupabaseConfigured();
  const [isHydrated, setIsHydrated] = useState(!isConfigured);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    void supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        setAuthLinkError(error.message);
        setIsHydrated(true);
        return;
      }
      setUser(data.session?.user ?? null);
      setIsHydrated(true);
    }).catch((error: unknown) => {
      setAuthLinkError(error instanceof Error ? error.message : 'session_restore_failed');
      setIsHydrated(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === 'PASSWORD_RECOVERY') setIsRecoveryMode(true);
      setIsHydrated(true);
    });
    const handleUrl = async (url: string | null) => {
      if (!url) return;
      const { queryParams } = Linking.parse(url);
      const code = queryParams?.code;
      const tokenHash = queryParams?.token_hash;
      const type = queryParams?.type;
      if (typeof code === 'string') {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) setAuthLinkError(error.message);
      } else if (typeof tokenHash === 'string' && type === 'recovery') {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: 'recovery',
        });
        if (error) setAuthLinkError(error.message);
      }
    };
    void Linking.getInitialURL().then(handleUrl).catch((error: unknown) => {
      setAuthLinkError(
        error instanceof Error ? error.message : 'Could not process authentication link.',
      );
    });
    const linkSubscription = Linking.addEventListener('url', ({ url }) => {
      void handleUrl(url).catch((error: unknown) => {
        setAuthLinkError(
          error instanceof Error ? error.message : 'Could not process authentication link.',
        );
      });
    });
    return () => {
      subscription.unsubscribe();
      linkSubscription.remove();
    };
  }, []);

  const preferredUsername =
    typeof user?.user_metadata.preferred_username === 'string'
      ? user.user_metadata.preferred_username
      : null;

  useEffect(() => {
    if (!preferredUsername) return;

    void Promise.resolve()
      .then(() => {
        setUsernameReservationStatus('pending');
        return reserveUsername(preferredUsername);
      })
      .then(
        () => setUsernameReservationStatus('complete'),
        () => setUsernameReservationStatus('failed'),
      );
  }, [preferredUsername]);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isHydrated,
    isConfigured,
    isRecoveryMode,
    authLinkError,
    clearAuthLinkError: () => setAuthLinkError(null),
    usernameReservationStatus,
    register: async ({ fullName, username, email, password }) => {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error('Supabase is not configured.');

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: 'cunjuq://auth/login',
          data: {
            full_name: fullName.trim(),
            preferred_username: username,
          },
        },
      });
      if (error) throw error;
      if (!data.user) throw new Error('Supabase did not return a user after signup.');

      return {
        user: data.user,
        emailConfirmationRequired: data.session === null,
      };
    },
    login: async (email, password) => {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error('Supabase is not configured.');

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      if (!data.user) throw new Error('Supabase did not return a user after login.');

      return data.user;
    },
    retryUsernameReservation: async () => {
      if (!preferredUsername) {
        throw new Error('No username is awaiting reservation.');
      }
      setUsernameReservationStatus('pending');
      try {
        await reserveUsername(preferredUsername);
        setUsernameReservationStatus('complete');
        return true;
      } catch {
        setUsernameReservationStatus('failed');
        return false;
      }
    },
    logout: async () => {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error('Supabase is not configured.');
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUsernameReservationStatus('idle');
    },
    deleteAccount: async () => {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error('Supabase is not configured.');
      const { data, error } = await supabase.functions.invoke('delete-account', { body: {} });
      if (error) throw error;
      if (data?.deleted !== true || typeof data?.mediaCleanupComplete !== 'boolean') {
        throw new Error('Account deletion returned an invalid response.');
      }
      const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
      if (signOutError) throw signOutError;
      setUsernameReservationStatus('idle');
      return data.mediaCleanupComplete;
    },
    resetPassword: async (email) => {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error('Supabase is not configured.');
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: 'cunjuq://auth/reset-password',
      });
      if (error) throw error;
    },
    updatePassword: async (password) => {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error('Supabase is not configured.');
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setIsRecoveryMode(false);
    },
  }), [
    user,
    isHydrated,
    isConfigured,
    isRecoveryMode,
    authLinkError,
    usernameReservationStatus,
    preferredUsername,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
