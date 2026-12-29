/* Forgot password route (/forgot-password).
   Form to request a password reset link via email.
   Connects to POST /api/v1/auth/forgot-password backend endpoint.
   Aligns with api.md endpoint contracts and design system tokens.
   Supports CSRF token validation and reset token cookie.
*/

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { GlowingCard } from '@/components/premium-ui';
import { Loader2, AlertCircle, Mail, CheckCircle } from 'lucide-react';
import { useToast } from '@/lib/toast';

// Forgot password schema
const ForgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email').min(1, 'Email is required'),
});

type ForgotPasswordFormValues = z.infer<typeof ForgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const [csrfToken, setCsrfToken] = useState<string | null>(null);

  // Form state
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  // Extract CSRF token from cookies on mount
  useEffect(() => {
    const getCsrfToken = () => {
      const cookies = document.cookie.split(';').reduce((acc, cookie) => {
        const [name, value] = cookie.trim().split('=');
        acc[name] = value;
        return acc;
      }, {} as Record<string, string>);
      return cookies.csrf_token || null;
    };
    setCsrfToken(getCsrfToken());
  }, []);

  // Request password reset
  const onSubmit = async (data: ForgotPasswordFormValues) => {
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(csrfToken && { 'X-CSRF-Token': csrfToken }),
        },
        body: JSON.stringify({
          email: data.email,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMessage = result.detail || 'Failed to process password reset request. Please try again.';
        toast({
          title: 'Password Reset Request Failed',
          description: errorMessage,
          variant: 'destructive',
        });
        setIsLoading(false);
        return;
      }

      // Show success state - reset token cookie was set by backend
      setEmail(data.email);
      setIsSuccess(true);
      setIsLoading(false);

      // Reset form after short delay
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (error: any) {
      console.error('Forgot password error:', error);
      toast({
        title: 'Password Reset Request Failed',
        description: error.message || 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  // Go to login page
  const goToLogin = () => {
    router.push('/login');
  };

  if (isSuccess && email) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[--background] to-[--color-cream]">
        <GlowingCard>
          <div className="px-8 py-10 max-w-md w-full text-center">
            <CheckCircle className="w-16 h-16 text-[--color-electric] mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-[--color-deep] mb-2">
              Reset Link Sent
            </h1>
            <p className="text-[--color-secondary-text] text-sm mb-6">
              If an account with that email exists, a password reset link has been sent to:
            </p>
            <p className="font-medium text-[--color-primary-text] mb-6">
              {email}
            </p>
            <button
              onClick={goToLogin}
              className="px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg"
            >
              Continue to Login
            </button>
          </div>
        </GlowingCard>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[--background] to-[--color-cream]">
      <GlowingCard>
        <div className="px-8 py-10 max-w-md w-full">
          <h1 className="text-2xl font-bold text-[--color-deep] mb-6 text-center">
            Forgot Password
          </h1>

          <p className="text-[--color-secondary-text] text-sm text-center mb-8">
            Enter your email address below and we'll send you a password reset link.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-3">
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
                placeholder="john.doe@example.com"
                required
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending reset link...</span>
                </div>
              ) : (
                'Send Reset Link'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[--color-secondary-text] text-sm">
              Remember your password?{' '}
              <Link
                href="/login"
                className="font-medium text-[--color-electric] hover:underline"
              >
                Sign in
              </Link>
            </p>
            <p className="text-xs text-[--color-secondary-text] text-center mt-2">
              A reset link will be sent to your email. Check your inbox (and spam folder).
            </p>
          </div>
        </div>
      </GlowingCard>
    </main>
  );
}