/* Reset password route (/reset-password).
   Form to complete password reset with a valid reset token from email link.
   Connects to POST /api/v1/auth/reset-password backend endpoint.
   Aligns with api.md endpoint contracts and design system tokens.
*/

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { GlowingCard } from '@/components/premium-ui';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/lib/toast';

// Reset password schema
const ResetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  new_password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one digit')
    .regex(/[^a-zA-Z0-9]/, 'Password must contain at least one special character'),
});

type ResetPasswordFormValues = z.infer<typeof ResetPasswordSchema>;

export default function ResetPasswordPage() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  // Form state
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(ResetPasswordSchema),
  });

  // Complete password reset
  const onSubmit = async (data: ResetPasswordFormValues) => {
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: data.token,
          new_password: data.new_password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMessage = result.detail || 'Failed to reset password. Please try again.';
        toast({
          title: 'Password Reset Failed',
          description: errorMessage,
          variant: 'destructive',
        });
        setIsLoading(false);
        return;
      }

      // Show success state
      setIsSuccess(true);
      setIsLoading(false);
    } catch (error: any) {
      console.error('Reset password error:', error);
      toast({
        title: 'Password Reset Failed',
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

  if (isSuccess) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[--background] to-[--color-cream]">
        <GlowingCard>
          <div className="px-8 py-10 max-w-md w-full text-center">
            <CheckCircle className="w-16 h-16 text-[--color-electric] mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-[--color-deep] mb-2">
              Password Reset Successful!
            </h1>
            <p className="text-[--color-secondary-text] text-sm mb-6">
              Your password has been reset successfully. You can now log in with your new password.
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
            Reset Password
          </h1>

          <p className="text-[--color-secondary-text] text-sm text-center mb-8">
            Enter your reset token and new password below to set a new password.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-3">
              <label
                htmlFor="token"
                className="block text-sm font-medium text-[--color-primary-text]"
              >
                Reset token
              </label>
              <input
                id="token"
                type="text"
                {...register('token', { required: 'Reset token is required' } as any)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[--color-border] dark:bg-slate-800 dark:border-[--color-secondary-text] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                placeholder="reset-token-xyz123..."
                required
              />
              {errors.token && (
                <p className="text-sm text-red-600">{errors.token.message}</p>
              )}
            </div>

            <div className="space-y-3">
              <label
                htmlFor="new_password"
                className="block text-sm font-medium text-[--color-primary-text]"
              >
                New password
              </label>
              <input
                id="new_password"
                type="password"
                {...register('new_password', {
                  required: 'New password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' },
                  maxLength: { value: 128, message: 'Password must be at most 128 characters' },
                } as any)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[--color-border] dark:bg-slate-800 dark:border-[--color-secondary-text] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                placeholder="Enter new password"
                minLength={8}
                maxLength={128}
                required
              />
              {errors.new_password && (
                <p className="text-sm text-red-600">{errors.new_password.message}</p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Resetting password...</span>
                  </div>
                ) : ('Reset Password')}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[--color-secondary-text] text-sm">
              Don't have a reset link?{' '}
              <Link
                href="/forgot-password"
                className="font-medium text-[--color-electric] hover:underline"
              >
                Request a new password reset
              </Link>
            </p>
          </div>
        </div>
      </GlowingCard>
    </main>
  );
}