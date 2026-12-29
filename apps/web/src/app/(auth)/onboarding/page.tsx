/* Onboarding route (/onboarding).
   21st.dev SolaceUI-inspired split-layout aesthetic.
   Multi-step onboarding flow connecting to FastAPI /api/v1/onboarding endpoints.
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
import { Loader2, CheckCircle, AlertCircle, GraduationCap, Brain, Clock, User } from 'lucide-react';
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

const checkSupabaseSession = async (): Promise<boolean> => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    saveSessionToStorage(session);
    return true;
  }
  return false;
};

const OnboardingSchema = z.object({
  full_name: z.string().min(2, 'Full name must be at least 2 characters'),
  experience_level: z.enum(['beginner', 'intermediate', 'advanced']),
  learning_interests: z.array(z.string()).min(1, 'Select at least one interest'),
  career_goals: z.array(z.string()).min(1, 'At least one career goal is required'),
  weekly_commitment_hours: z.number().int().min(1).max(60),
});

type OnboardingFormValues = z.infer<typeof OnboardingSchema>;

const onboardingSteps = [
  { id: 1, title: 'Basic Profile', description: 'Tell us your name so we can personalize your experience' },
  { id: 2, title: 'Experience Level', description: 'Select your current skill level' },
  { id: 3, title: 'Learning Interests', description: 'Choose topics you want to learn' },
  { id: 4, title: 'Career Goals', description: 'Share your career objectives' },
  { id: 5, title: 'Weekly Commitment', description: 'How many hours per week can you dedicate?' },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<OnboardingFormValues>({
    resolver: zodResolver(OnboardingSchema),
    defaultValues: {
      full_name: '',
      experience_level: 'beginner',
      learning_interests: [],
      career_goals: [],
      weekly_commitment_hours: 5,
    },
  });

  const watchedName = watch('full_name');
  const watchedExperienceLevel = watch('experience_level');
  const watchedInterests = watch('learning_interests') || [];
  const watchedCareerGoals = watch('career_goals') || [];
  const watchedHours = watch('weekly_commitment_hours');

  useEffect(() => {
    const token = getAuthToken();

    // Check for Supabase session first (handles OAuth callback cases)
    const checkExistingSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        saveSessionToStorage(session);
        // Redirect to dashboard if onboarding is complete, otherwise stay on onboarding
        if (session.user?.user_metadata?.onboarding_complete) {
          router.push('/dashboard');
        } else {
          setIsCheckingAuth(false);
        }
        return;
      }

      // Fall back to localStorage token (legacy)
      if (token) {
        setIsCheckingAuth(false);
        return;
      }

      // No session found, redirect to login
      router.push('/login');
    };
    checkExistingSession();
  }, [router]);

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[--color-navy] via-[--color-deep] to-[--color-navy]">
        {/* 21st.dev SolaceUI-inspired loading state */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -inset-40 bg-gradient-to-r from-[--color-navy] via-[--color-deep] to-[--color-navy] opacity-30"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="absolute top-16 left-1/4 w-64 h-64 text-[--color-electric]/15" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>
        {/* Glassmorphism container */}
        <div className="relative z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl">
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-[--color-electric] mb-4" />
            <p className="text-[--color-secondary-text] dark:text-gray-400">Verifying authentication...</p>
          </div>
        </div>
      </main>
    );
  }

  const onStep1Submit = (data: OnboardingFormValues) => setStep(2);
  const onStep2Submit = (data: OnboardingFormValues) => setStep(3);
  const onStep3Submit = (data: OnboardingFormValues) => setStep(4);
  const onStep4Submit = (data: OnboardingFormValues) => setStep(5);

  const onStep5Submit = async (data: OnboardingFormValues) => {
    setIsLoading(true);

    const token = getAuthToken();
    if (!token) {
      toast({
        title: 'Authentication Error',
        description: 'Please log in to continue.',
        variant: 'destructive',
      });
      setIsLoading(false);
      router.push('/login');
      return;
    }

    try {
      // 1. Update user metadata in Supabase directly
      // This bypasses the need for the FastAPI backend if it's down
      const { data: updateData, error: updateError } = await supabase.auth.updateUser({
        data: {
          onboarding_complete: true,
          experience_level: data.experience_level,
          learning_interests: data.learning_interests,
          career_goals: data.career_goals,
          weekly_commitment_hours: data.weekly_commitment_hours,
          full_name: data.full_name,
        }
      });

      if (updateError) {
        throw updateError;
      }

      // 2. Try to notify the backend, but don't fail if it's down
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/onboarding/complete`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            experience_level: data.experience_level,
            interests: data.learning_interests,
            career_goals: data.career_goals,
            weekly_commitment_hours: data.weekly_commitment_hours,
          }),
        });
        // We ignore the response here because we've already updated Supabase
      } catch (e) {
        console.warn('Backend onboarding notification failed, but Supabase was updated:', e);
      }

      toast({
        title: 'Onboarding Complete!',
        description: 'Welcome to Codeophobia! Your profile has been set up.',
      });

      // 3. Update localStorage
      const authData = localStorage.getItem('codeophobia_auth');
      if (authData) {
        try {
          const parsed = JSON.parse(authData);
          const updatedUser = {
            ...parsed.user,
            onboarding_complete: true,
            experience_level: data.experience_level,
            learning_interests: data.learning_interests,
            career_goals: data.career_goals,
            weekly_commitment_hours: data.weekly_commitment_hours,
            name: data.full_name || parsed.user.name,
          };

          localStorage.setItem('codeophobia_auth', JSON.stringify({
            ...parsed,
            user: updatedUser,
          }));

          localStorage.setItem('codeophobia_user', JSON.stringify({
            user: updatedUser,
          }));
        } catch (e) {
          console.error('Error updating localStorage:', e);
        }
      }

      setIsLoading(false);
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Onboarding error:', error);
      toast({
        title: 'Onboarding Failed',
        description: error.message || 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[--color-deep] via-[--color-navy] to-[--color-navy]">
      {/* Background geometric patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[--color-electric]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[--color-cream]/5 rounded-full blur-3xl"></div>
        <svg className="absolute top-20 left-10 w-32 h-32 text-[--color-electric]/20" viewBox="0 0 100 100" fill="none">
          <polygon points="50,5 95,95 5,95" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
        <svg className="absolute bottom-20 right-20 w-24 h-24 text-[--color-cream]/30" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[--color-electric]/40 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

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
              Complete your profile to access personalized learning paths and AI-powered engineering simulations.
            </p>

            {/* Accent line */}
            <div className="w-40 h-1.5 bg-gradient-to-r from-[--color-electric] to-[--color-cta-primary] rounded-full"></div>
          </div>
        </div>

        {/* Right side - Onboarding form */}
        <div className="w-full p-6 sm:p-12 lg:p-16 flex-1 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            {/* Stepper Navigation */}
            <div className="mb-8 flex justify-between items-center">
              {onboardingSteps.map((s, idx) => {
                const isActive = step === s.id;
                const isCompleted = step > s.id;
                return (
                  <div key={s.id} className="flex items-center">
                    <div className="relative">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${isCompleted ? 'bg-[--color-electric] border-[--color-electric]' : 'border-2 border-[--color-secondary-text]'}`}
                      >
                        {isCompleted ? (
                          <CheckCircle className="w-4 h-4 text-white absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2" />
                        ) : (
                          s.id
                        )}
                      </div>
                    </div>
                    {idx < onboardingSteps.length && (
                      <div className="w-12 h-px bg-gray-200 dark:bg-gray-700" />
                    )}
                  </div>
                );
              })}
            </div>

            <h1 className="text-3xl font-bold text-[--color-deep] dark:text-white mb-2 text-center md:text-left">
              {onboardingSteps[step - 1].title}
            </h1>

            <p className="text-[--color-secondary-text] dark:text-gray-400 text-sm text-center md:text-left mb-6">
              {onboardingSteps[step - 1].description}
            </p>

            {/* Step Content */}
            {step === 1 && (
              <form onSubmit={handleSubmit(onStep1Submit)} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="full_name" className="block text-sm font-medium text-[--color-primary-text] dark:text-gray-200">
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

                <button type="button" onClick={() => setStep(2)} className="w-full px-6 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
                  Next: Experience Level
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit(onStep2Submit)} className="space-y-6">
                <p className="text-[--color-secondary-text] dark:text-gray-400 text-sm mb-4">
                  Select your current skill level
                </p>

                <div className="space-y-3">
                  {(['beginner', 'intermediate', 'advanced'] as const).map((level) => {
                    const selected = watchedExperienceLevel === level;
                    return (
                      <label
                        key={level}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed cursor-pointer transition-all ${selected
                          ? 'bg-[--color-electric]/10 border-[--color-electric]'
                          : 'border-gray-200 dark:border-gray-700 hover:border-[--color-electric] bg-gray-50 dark:bg-slate-800'
                        }`}
                        onClick={() => setValue('experience_level', level)}
                      >
                        <input
                          type="radio"
                          checked={selected}
                          onChange={() => {}}
                          className="w-4 h-4 opacity-0 cursor-pointer"
                        />
                        <div className={`flex-1 select-none ${selected ? 'text-[--color-electric]' : 'text-[--color-primary-text]'} relative before:absolute before:top-1/2 before:-translate-y-1/2 before:w-3 before:h-3 before:rounded-full before:bg-gray-300 dark:bg-gray-600 before:transition-colors before:checked:${selected ? 'before:bg-[--color-electric]' : ''}`} />
                        <span className="font-medium capitalize select-none">{level}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="flex gap-3 justify-between">
                  <button type="button" onClick={() => setStep(1)} className="px-6 py-3 rounded-xl text-[--color-secondary-text] dark:text-gray-400 hover:text-[--color-electric] transition-colors">
                    Back
                  </button>
                  <button type="button" onClick={() => setStep(3)} className="flex-1 px-6 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
                    Next: Learning Interests
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handleSubmit(onStep3Submit)} className="space-y-6">
                <p className="text-[--color-secondary-text] dark:text-gray-400 text-sm mb-4">
                  Choose topics you want to learn
                </p>

                <div className="space-y-2">
                  {['python', 'javascript', 'databases', 'machine-learning', 'devops', 'security', 'data-science'].map((interest) => {
                    const checked = watchedInterests.includes(interest);
                    return (
                      <label
                        key={interest}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-[--color-electric] cursor-pointer transition-all bg-white dark:bg-slate-800"
                        onClick={() => {
                          const newInterests = checked
                            ? watchedInterests.filter(i => i !== interest)
                            : [...watchedInterests, interest];
                          setValue('learning_interests', newInterests);
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {}}
                          className="w-4 h-4 text-[--color-electric] cursor-pointer"
                        />
                        <span className="text-[--color-primary-text] dark:text-white select-none capitalize">{interest.replace('-', ' ')}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="flex gap-3 justify-between">
                  <button type="button" onClick={() => setStep(2)} className="px-6 py-3 rounded-xl text-[--color-secondary-text] dark:text-gray-400 hover:text-[--color-electric] transition-colors">
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={watchedInterests.length === 0}
                    onClick={() => {
                      setValue('learning_interests', watchedInterests, { shouldValidate: true });
                      setStep(4);
                    }}
                    className="flex-1 px-6 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              </form>
            )}

            {step === 4 && (
              <form onSubmit={handleSubmit(onStep4Submit)} className="space-y-6">
                <p className="text-[--color-secondary-text] dark:text-gray-400 text-sm mb-4">
                  Share your career objectives
                </p>

                <div className="space-y-2">
                  {['become-software-engineer', 'lead-engineering-team', 'data-analysis-profession', 'machine-learning-engineer', 'tech-entrepreneur', 'cybersecurity-specialist'].map((goal) => {
                    const checked = watchedCareerGoals.includes(goal);
                    return (
                      <label
                        key={goal}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-[--color-electric] cursor-pointer transition-all bg-white dark:bg-slate-800"
                        onClick={() => {
                          const newGoals = checked
                            ? watchedCareerGoals.filter(g => g !== goal)
                            : [...watchedCareerGoals, goal];
                          setValue('career_goals', newGoals);
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {}}
                          className="w-4 h-4 text-[--color-electric] cursor-pointer"
                        />
                        <span className="text-[--color-primary-text] dark:text-white select-none capitalize">{goal.replace(/-/g, ' ')}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="flex gap-3 justify-between">
                  <button type="button" onClick={() => setStep(3)} className="px-6 py-3 rounded-xl text-[--color-secondary-text] dark:text-gray-400 hover:text-[--color-electric] transition-colors">
                    Back
                  </button>
                  <button type="submit" className="w-full px-6 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
                    Next: Weekly Commitment
                  </button>
                </div>
              </form>
            )}

            {step === 5 && (
              <form onSubmit={handleSubmit(onStep5Submit)} className="space-y-6">
                <p className="text-[--color-secondary-text] dark:text-gray-400 text-sm mb-4">
                  How many hours per week can you dedicate to learning?
                </p>

                <div className="space-y-2">
                  <input
                    type="number"
                    {...register('weekly_commitment_hours', {
                      required: 'Weekly commitment is required',
                      min: { value: 1, message: 'Must be at least 1' },
                      max: { value: 60, message: 'Must be at most 60' },
                    })}
                    min={1}
                    max={60}
                    value={watchedHours || 5}
                    className="w-full px-4 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors text-lg font-medium"
                    placeholder="5"
                    required
                  />
                  {errors.weekly_commitment_hours && (
                    <p className="text-sm text-red-500">{errors.weekly_commitment_hours.message}</p>
                  )}
                </div>

                <div className="flex gap-3 justify-between">
                  <button type="button" onClick={() => setStep(4)} className="px-6 py-3 rounded-xl text-[--color-secondary-text] dark:text-gray-400 hover:text-[--color-electric] transition-colors">
                    Back
                  </button>
                  <button type="submit" disabled={isLoading} className="flex-1 px-6 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed">
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Completing onboarding...</span>
                      </div>
                    ) : (
                      'Complete Onboarding'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}