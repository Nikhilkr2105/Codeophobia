/* Login route (/login).
   Connects to FastAPI /api/v1/auth/login with Zod validation,
   Argon2id password verification, and JWT token issuance.
   Aligns with api.md endpoint contracts and design system tokens.
*/

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PremiumBadge } from '@/components/premium-ui';
import { GlowingCard } from '@/components/premium-ui';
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

  // react-hook-form setup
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

      // Login successful - store tokens and redirect
      if (result.access_token && result.user) {
        // Store auth tokens in localStorage
        const tokenData = {
          access_token: result.access_token,
          refresh_token: result.refresh_token,
          token_type: result.token_type,
          expires_in: result.expires_in,
          user: result.user,
        };
        localStorage.setItem('codeophobia_auth', JSON.stringify(tokenData));

        setIsLoading(false);

        // Check if onboarding is complete, redirect accordingly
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
    <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[--background] to-[--color-cream]">
      <GlowingCard>
        <div className="px-8 py-10 max-w-md w-full">
          <h1 className="text-2xl font-bold text-[--color-deep] mb-6 text-center">Welcome Back</h1>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[--color-primary-text]"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                {...register('email', { required: 'Email is required' } as any)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[--color-border] dark:bg-slate-800 dark:border-[--color-secondary-text] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                placeholder="user@example.com"
                required
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[--color-primary-text]"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                {...register('password', { required: 'Password is required' } as any)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[--color-border] dark:bg-slate-800 dark:border-[--color-secondary-text] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                placeholder="••••••••"
                required
              />
              {errors.password && (
                <p className="text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-transform"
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

            {/*div className="text-sm text-[--color-secondary-text] text-center">
              Don't have an account? <Link href="/signup" className="font-medium underline hover:text-[--color-electric] transition-colors">Create Account</Link>
            </div>*/}
          </form>
        </div>
      </GlowingCard>

      {/* Footer link CTA */}
      <div className="mt-8 text-center">
        <p className="text-sm text-[--color-secondary-text]">
          Don't have an account? <Link href="/signup" className="font-medium underline hover:text-[--color-electric] transition-colors">Create Account</Link>
        </p>
      </div>
    </main>
  );
}