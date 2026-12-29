/* Signup route (/signup).
   21st.dev SolaceUI-inspired split-layout aesthetic.
   Tagline: "Tutorials End... Engineering Begins"
   Brand: Nikhil (Nikhil Sharma)
*/

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

// Google SVG icon component (Google icon not exported from lucide-react)
function GoogleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}
import { useToast } from '@/lib/toast';
import { signInWithGoogle, signUpWithEmail, supabase, saveSessionToStorage, loadSessionFromStorage } from '@/lib/supabase';

const SignupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must be at most 128 characters')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one digit')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
  full_name: z.string().min(2, 'Full name must be at least 2 characters').optional(),
});

type SignupFormValues = z.infer<typeof SignupSchema>;

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Check if redirected with error from auth callback
    const params = new URLSearchParams(window.location.search);
    if (params.get('error') === 'true') {
      toast({
        title: 'Authentication Error',
        description: 'Google sign-up failed or was cancelled. Please try again.',
        variant: 'destructive',
      });
    }

    // Check for existing session on mount (handles OAuth callback with token in URL hash)
    const checkExistingSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        saveSessionToStorage(session);
        router.replace(session.user?.user_metadata?.onboarding_complete ? '/dashboard' : '/onboarding');
      }
    };
    checkExistingSession();
  }, [toast, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SignupFormValues>({
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      email: '',
      password: '',
      full_name: '',
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          full_name: data.full_name || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorCode = result.error_code || 'AUTH_REGISTRATION_FAILED';
        let errorMessage = result.detail || 'Registration failed. Please try again.';

        switch (errorCode) {
          case 'AUTH_EMAIL_EXISTS':
            errorMessage = 'An account with this email already exists.';
            break;
          case 'AUTH_WEAK_PASSWORD':
            errorMessage = 'Password does not meet complexity requirements.';
            break;
          case 'AUTH_INVALID_EMAIL':
            errorMessage = 'Invalid email address format.';
            break;
          default:
            errorMessage = result.detail || 'Registration failed. Please try again.';
        }

        toast({
          title: 'Registration Failed',
          description: errorMessage,
          variant: 'destructive',
        });
        setIsLoading(false);
        return;
      }

      if (result.access_token && result.user) {
        const tokenData = {
          access_token: result.access_token,
          refresh_token: result.refresh_token || '',
          token_type: result.token_type || 'bearer',
          expires_in: result.expires_in || 3600,
          expires_at: Date.now() + (result.expires_in || 3600) * 1000,
          user: result.user,
        };
        localStorage.setItem('codeophobia_auth', JSON.stringify(tokenData));

        setIsLoading(false);
        router.push('/onboarding');
      } else {
        toast({
          title: 'Registration Failed',
          description: 'Registration succeeded but no tokens were returned.',
          variant: 'destructive',
        });
        setIsLoading(false);
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      toast({
        title: 'Registration Failed',
        description: error.message || 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[--color-navy] via-[--color-deep] to-[--color-navy]">
      {/* 21st.dev SolaceUI-inspired split layout with glassmorphism */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Deep gradient background overlays */}
        <div className="absolute -inset-40 bg-gradient-to-r from-[--color-navy] via-[--color-deep] to-[--color-navy] opacity-30"></div>

        {/* Geometric floating shapes */}
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="absolute top-16 left-1/4 w-64 h-64 text-[--color-electric]/15" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
          <svg className="absolute bottom-1/4 right-1/6 w-48 h-48 text-[--color-cream]/20" viewBox="0 0 100 100" fill="none">
            <polygon points="50,5 95,95 5,95" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>

      {/* Glassmorphism container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col-reverse md:flex-row rounded-3xl overflow-hidden shadow-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/20 dark:border-slate-700/30">

        {/* Left side - Brand visual with Nikhil's photo */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[--color-navy] via-[--color-deep] to-[--color-navy] p-8 flex-col justify-center items-center">
          <div className="space-y-10 text-center px-8">
            {/* Brand area with Nikhil's photo */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-[--color-electric]/30 shadow-2xl overflow-hidden bg-black">
                <img
                  src="/brand-avatar.jpg"
                  alt="Nikhil - Codeophobia Founder"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Name/Title */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-2">
                Nikhil Sharma
              </h3>
              <p className="text-lg text-gray-300">
                Founder, Codeophobia
              </p>
            </div>

            {/* Tagline - 21st.dev style */}
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-white leading-tight">
                Tutorials End...
              </h2>
              <h2 className="text-4xl font-bold text-[--color-electric] leading-tight">
                Engineering Begins
              </h2>
            </div>

            <p className="text-lg text-gray-300 max-w-md mx-auto leading-relaxed">
              Join thousands of developers mastering engineering through AI-powered simulations and hands-on challenges.
            </p>

            {/* Feature highlights */}
            <ul className="space-y-3 text-gray-300 text-left">
              <li className="flex items-center justify-center gap-3">
                <div className="w-2 h-2 bg-[--color-electric] rounded-full"></div>
                <span>Real-world engineering simulators</span>
              </li>
              <li className="flex items-center justify-center gap-3">
                <div className="w-2 h-2 bg-[--color-electric] rounded-full"></div>
                <span>AI-powered mentorship & hints</span>
              </li>
              <li className="flex items-center justify-center gap-3">
                <div className="w-2 h-2 bg-[--color-electric] rounded-full"></div>
                <span>Progressive skill development</span>
              </li>
            </ul>

            {/* Accent line */}
            <div className="w-40 h-1.5 bg-gradient-to-r from-[--color-electric] to-[--color-cta-primary] rounded-full"></div>
          </div>
        </div>

        {/* Right side - Signup form */}
        <div className="w-full p-6 sm:p-12 lg:p-16 flex-1 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            {/* Header */}
            <div className="mb-10 text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-[--color-deep] dark:text-white mb-3">
                Create Your Account
              </h1>
              <p className="text-[--color-secondary-text] dark:text-gray-400">
                Start your engineering journey today
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label
                  htmlFor="full_name"
                  className="block text-sm font-medium text-[--color-primary-text] dark:text-gray-200"
                >
                  Full Name
                </label>
                <input
                  id="full_name"
                  type="text"
                  {...register('full_name')}
                  suppressHydrationWarning
                  className="w-full px-4 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                  placeholder="Nikhil Sharma"
                />
                {errors.full_name && (
                  <p className="text-sm text-red-500">{errors.full_name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[--color-primary-text] dark:text-gray-200"
                >
                  Email address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    suppressHydrationWarning
                    className="w-full px-4 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                    placeholder="nikhil@example.com"
                  />
                  {errors.email && (
                    <p className="absolute right-0 top-10 text-sm text-red-500">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[--color-primary-text] dark:text-gray-200"
                >
                  Password
                </label>
                <div className="space-y-1">
                  <input
                    id="password"
                    type="password"
                    {...register('password')}
                    suppressHydrationWarning
                    className="w-full px-4 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                    placeholder="••••••••"
                  />
                  {errors.password && (
                    <p className="text-sm text-red-500">{errors.password.message}</p>
                  )}
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    Password must include uppercase, lowercase, number, and special character
                  </p>
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:ring-offset-2"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Creating account...</span>
                  </div>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            {/* Google OAuth button */}
            <div className="mt-4">
              <button
                onClick={() => signInWithGoogle()}
                disabled={isLoading}
                className="w-full px-6 py-3.5 rounded-xl border border-gray-300 dark:border-gray-600 text-[--color-primary-text] dark:text-gray-100 font-medium transition-colors hover:bg-[--color-electric] hover:text-white focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:ring-offset-2"
              >
                <div className="flex items-center justify-center gap-3">
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </div>
              </button>
            </div>

            {/* Footer link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-[--color-secondary-text] dark:text-gray-400">
                Already have an account?{' '}
                <Link href="/login" className="font-medium text-[--color-electric] hover:text-[--color-cta-dark] transition-colors">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}