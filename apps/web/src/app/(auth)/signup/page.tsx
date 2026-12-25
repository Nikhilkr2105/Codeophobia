/* Signup route (/signup).
   Connects to FastAPI /api/v1/auth/register with Zod validation,
   Argon2id password hashing, and JWT token issuance.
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
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/lib/toast';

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

  // react-hook-form setup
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
        // Handle known error codes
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

      // Registration successful - store tokens and redirect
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

        // Mark onboarding as not complete yet - user needs to complete onboarding
        // The onboarding flow will update this via the API

        setIsSuccess(true);
        setIsLoading(false);
        // Don't redirect immediately - let user see the success state with "Complete Onboarding" CTA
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
    <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[--background] to-[--color-cream]">
      <GlowingCard>
        <div className="px-8 py-10 max-w-md w-full">
          {isSuccess ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full mx-auto bg-[--color-electric]/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-[--color-electric]" />
              </div>
              <h1 className="text-2xl font-bold text-[--color-deep] mb-2">Welcome!</h1>
              <p className="text-[--color-secondary-text] text-sm mb-6">
                Your account has been created successfully. Please complete your onboarding.
              </p>
              <Link
                href="/onboarding"
                className="px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              >
                Complete Onboarding
              </Link>
            </div>
          ) : (
            <div>
              <h1 className="text-2xl font-bold text-[--color-deep] mb-6 text-center">Create Account</h1>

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

              {/** Full name is optional, but shown for completeness ***/}
              <div className="space-y-2">
                <label
                  htmlFor="full_name"
                  className="block text-sm font-medium text-[--color-primary-text]"
                >
                  Full name (optional)
                </label>
                <input
                  id="full_name"
                  type="text"
                  {...register('full_name')}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[--color-border] dark:bg-slate-800 dark:border-[--color-secondary-text] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-transform"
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
            </div>
          )}
        </div>
      </GlowingCard>

      {/* Footer link CTA */}
      <div className="mt-8 text-center">
        <p className="text-sm text-[--color-secondary-text]">
          Already have an account? <Link href="/login" className="font-medium underline hover:text-[--color-electric] transition-colors">Sign In</Link>
        </p>
      </div>
    </main>
  );
}