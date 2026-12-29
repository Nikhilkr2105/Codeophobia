/**
 * Supabase client singleton for authentication and data operations.
 * Supports Google OAuth and email/password authentication.
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo-anon-key';

// Supabase client instance
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      // Persist session in localStorage
      persistSession: true,
      // Auto-refresh token
      autoRefreshToken: true,
      // Store session across tabs
      detectSessionInUrl: true,
    },
    // Real-time configuration
    realtime: {
      params: {
        events: ['*'],
      },
    },
  }
);

// Type definitions for authenticated user
export interface SupabaseUser {
  id: string;
  email: string | null;
  app_metadata?: Record<string, any>;
  created_at?: string;
  updated_at?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
    onboarding_complete?: boolean;
  };
}

// Sign in with Google OAuth
export const signInWithGoogle = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      // Redirect to dashboard after successful Google auth
      redirectTo: typeof window !== 'undefined'
        ? `${window.location.origin}/auth/callback`
        : undefined,
      queryParams: {
        prompt: 'select_account',
        access_type: 'offline',
      },
    },
  });

  if (error) {
    throw error;
  }

  return data;
};

// Sign in with email/password
export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return data;
};

// Sign up with email/password
export const signUpWithEmail = async (email: string, password: string, fullName?: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    throw error;
  }

  return data;
};

// Sign out
export const signOut = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error('Sign out error:', error);
  }

  // Also clear localStorage to ensure clean state
  if (typeof window !== 'undefined') {
    localStorage.removeItem('codeophobia_auth');
    localStorage.removeItem('codeophobia_user');
  }
};

// Get current session
export const getCurrentSession = async () => {
  const { data: { session }, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  return session;
};

// Get current user
export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error) {
    throw error;
  }

  return user;
};

// Listen to auth state changes
export const onAuthStateChange = (callback: (event: string, session: any) => void) => {
  return supabase.auth.onAuthStateChange(callback);
};

// Convert Supabase session to localStorage format for compatibility
export const saveSessionToStorage = (session: any) => {
  if (!session || !session.user) return;

  const authData = {
    access_token: session.access_token,
    refresh_token: session.refresh_token,
    token_type: session.token_type,
    expires_in: session.expires_in,
    expires_at: session.expires_at,
    user: {
      id: session.user.id,
      email: session.user.email,
      name: session.user.user_metadata?.full_name,
      avatar: session.user.user_metadata?.avatar_url,
      role: 'user',
      is_active: true,
      is_superuser: false,
      created_at: session.user.created_at,
      last_login_at: new Date().toISOString(),
      onboarding_complete: session.user.user_metadata?.onboarding_complete ?? false,
    },
  };

  localStorage.setItem('codeophobia_auth', JSON.stringify(authData));
  localStorage.setItem('codeophobia_user', JSON.stringify({
    user: authData.user,
  }));
};

// Load session from localStorage
export const loadSessionFromStorage = () => {
  if (typeof window === 'undefined') return null;

  try {
    const authData = localStorage.getItem('codeophobia_auth');
    if (authData) {
      return JSON.parse(authData);
    }
  } catch (error) {
    console.error('Error loading session from storage:', error);
  }

  return null;
};

// Check if Supabase is configured properly
export const isSupabaseConfigured = () => {
  return SUPABASE_URL && SUPABASE_URL !== 'http://localhost:8000';
};