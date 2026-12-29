'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2, AlertCircle } from 'lucide-react';
import { useToast } from '@/lib/toast';
import { supabase, saveSessionToStorage } from '@/lib/supabase';

const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  const authData = localStorage.getItem('codeophobia_auth');
  if (authData) {
    try {
      const parsed = JSON.parse(authData);
      return parsed.access_token;
    } catch {
      return null;
    }
  }
  return null;
};

interface AuthState {
  isLoading: boolean;
  error: string | null;
}

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({ isLoading: true, error: null });
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // 1. Check for Supabase session first
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();

        if (session) {
          // Sync Supabase session to localStorage for legacy components
          saveSessionToStorage(session);
          setAuthState({ isLoading: false, error: null });
          return;
        }

        // 2. Fallback to localStorage (legacy)
        const token = getAuthToken();
        if (!token) {
          setAuthState({ isLoading: false, error: null }); // Don't show error yet, just redirect
          router.replace('/login');
          return;
        }

        // 3. Validate manual token with backend (only if backend is up)
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/me`, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
            },
            // Add a short timeout so it doesn't hang if backend is down
            signal: AbortSignal.timeout(3000),
          });

          if (response.ok) {
            setAuthState({ isLoading: false, error: null });
            return;
          }
        } catch (e) {
          // If backend is down but we have a token, maybe allow it for now
          // or just proceed to login if it's not a Supabase session
          console.warn('Backend validation failed, but proceed if this is a dev environment');
        }

        router.replace('/login');
      } catch (error) {
        console.error('Auth check error:', error);
        setAuthState({ isLoading: false, error: 'Authentication check failed' });
        router.replace('/login');
      }
    };

    checkAuth();
  }, [router, pathname]);

  if (authState.isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-electric mx-auto" />
          <p className="text-secondary">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  if (authState.error) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background p-6">
        <div className="max-w-md w-full space-y-4">
          <div className="flex items-center gap-3 p-4 bg-red-900/20 border border-red-800 rounded-xl">
            <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-red-200">Authentication Error</h3>
              <p className="text-sm text-red-300">{authState.error}</p>
            </div>
          </div>
          <button
            onClick={() => router.replace('/login')}
            className="w-full px-4 py-2 rounded-xl bg-electric text-white font-medium hover:bg-electric/90 transition-colors"
          >
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}