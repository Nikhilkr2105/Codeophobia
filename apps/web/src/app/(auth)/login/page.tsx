/* Login route (/login).
   Ignitio-inspired split-layout design with geometric SVG decorations.
   21st.dev solaceui-inspired aesthetic.
   Tagline: "Tutorials End... Engineering Begins"
   Brand: Nikhil (Nikhil Sharma)
*/

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, AlertCircle, Lock } from 'lucide-react';
import { useToast } from '@/lib/toast';

const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof LoginSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorCode = result.error_code || 'AUTH_INVALID_CREDENTIALS';
        let errorMessage = result.detail || 'Invalid email or password. Please try again.';

        switch (errorCode) {
          case 'AUTH_ACCOUNT_INACTIVE':
            errorMessage = 'Your account is inactive. Please contact support.';
            break;
          case 'AUTH_RATE_LIMIT_EXCEEDED':
            errorMessage = 'Too many login attempts. Please wait 15 minutes before trying again.';
            break;
          case 'AUTH_INVALID_CREDENTIALS':
          default:
            errorMessage = result.detail || 'Invalid email or password. Please try again.';
        }

        toast({
          title: 'Login Failed',
          description: errorMessage,
          variant: 'destructive',
        });
        setIsLoading(false);
        return;
      }

      if (result.access_token && result.user) {
        const tokenData = {
          access_token: result.access_token,
          refresh_token: result.refresh_token,
          token_type: result.token_type,
          expires_in: result.expires_in,
          user: result.user,
        };
        localStorage.setItem('codeophobia_auth', JSON.stringify(tokenData));

        setIsLoading(false);

        if (result.user.onboarding_complete) {
          router.push('/');
        } else {
          router.push('/onboarding');
        }
      } else {
        toast({
          title: 'Login Failed',
          description: 'Login succeeded but no tokens were returned.',
          variant: 'destructive',
        });
        setIsLoading(false);
      }
    } catch (error: any) {
      console.error('Login error:', error);
      toast({
        title: 'Login Failed',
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

            {/* Accent line */}
            <div className="w-40 h-1.5 bg-gradient-to-r from-[--color-electric] to-[--color-cta-primary] rounded-full"></div>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="w-full p-6 sm:p-12 lg:p-16 flex-1 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            {/* Header */}
            <div className="mb-10 text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-[--color-deep] dark:text-white mb-3">
                Welcome Back
              </h1>
              <p className="text-[--color-secondary-text] dark:text-gray-400">
                Sign in to continue your engineering journey
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                    {...register('email', { required: 'Email is required' } as any)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                    placeholder="nikhil@example.com"
                    required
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
                <input
                  id="password"
                  type="password"
                  {...register('password', { required: 'Password is required' } as any)}
                  className="w-full px-4 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                  placeholder="••••••••"
                  required
                />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password.message}</p>
                )}
              </div>

              {/* Forgot password */}
              <div className="text-right">
                <Link
                  href="/forgot-password"
                  className="text-sm text-[--color-electric] hover:text-[--color-cta-dark] transition-colors"
                >
                  Forgot password?
                </Link>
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
                    <span>Signing in...</span>
                  </div>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Footer link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-[--color-secondary-text] dark:text-gray-400">
                Don't have an account?{' '}
                <Link href="/signup" className="font-medium text-[--color-electric] hover:text-[--color-cta-dark] transition-colors">
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}