/* Onboarding route (/onboarding).
   Multi-step onboarding flow connecting to FastAPI /api/v1/onboarding endpoints.
   Steps: Basic Profile → Experience Level → Learning Interests → Career Goals → Weekly Commitment → Completion.
   Aligns with api.md endpoint contracts and design system tokens.
*/

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PremiumBadge } from '@/components/premium-ui';
import { GlowingCard } from '@/components/premium-ui';
import { Loader2, CheckCircle, AlertCircle, GraduationCap, Brain, Clock } from 'lucide-react';
import { useToast } from '@/lib/toast';

// Helper to get auth token from localStorage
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

// Combined validation schema for the entire onboarding process
// All fields are required - no .optional() as that causes zodResolver type mismatch
const OnboardingSchema = z.object({
  full_name: z.string().min(2, 'Full name must be at least 2 characters'),
  experience_level: z.enum(['beginner', 'intermediate', 'advanced']),
  learning_interests: z.array(z.string()).min(1, 'Select at least one interest'),
  career_goals: z.array(z.string()).min(1, 'At least one career goal is required'),
  weekly_commitment_hours: z.number().int().min(1).max(60),
});

type OnboardingFormValues = z.infer<typeof OnboardingSchema>;

const onboardingSteps = [
  {
    id: 1,
    title: 'Basic Profile',
    description: 'Tell us your name so we can personalize your experience',
  },
  {
    id: 2,
    title: 'Experience Level',
    description: 'Select your current skill level',
  },
  {
    id: 3,
    title: 'Learning Interests',
    description: 'Choose topics you want to learn',
  },
  {
    id: 4,
    title: 'Career Goals',
    description: 'Share your career objectives',
  },
  {
    id: 5,
    title: 'Weekly Commitment',
    description: 'How many hours per week can you dedicate?',
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  // Form state for each step - using a single form for all data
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

  // Watch form values for each step
  const watchedName = watch('full_name');
  const watchedExperienceLevel = watch('experience_level');
  const watchedInterests = watch('learning_interests') || [];
  const watchedCareerGoals = watch('career_goals') || [];
  const watchedHours = watch('weekly_commitment_hours');

  // Check authentication on mount
  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      // Not authenticated - redirect to login
      router.push('/login');
    } else {
      setIsCheckingAuth(false);
    }
  }, [router]);

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[--background] to-[--color-cream]">
        <GlowingCard>
          <div className="px-8 py-10 max-w-md w-full text-center">
            <Loader2 className="w-8 h-8 animate-spin text-[--color-electric] mx-auto mb-4" />
            <p className="text-[--color-secondary-text]">Verifying authentication...</p>
          </div>
        </GlowingCard>
      </main>
    );
  }

  // Step 1: Basic Profile submission
  const onStep1Submit = (data: OnboardingFormValues) => {
    setStep(2);
  };

  // Step 2: Experience Level submission
  const onStep2Submit = (data: OnboardingFormValues) => {
    setStep(3);
  };

  // Step 3: Learning Interests submission
  const onStep3Submit = (data: OnboardingFormValues) => {
    setStep(4);
  };

  // Step 4: Career Goals submission - store as array
  const onStep4Submit = (data: OnboardingFormValues) => {
    setStep(5);
  };

  // Step 5: Weekly Commitment submission + complete onboarding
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

      const result = await response.json();

      if (!response.ok) {
        const errorMessage = result.detail || 'Failed to complete onboarding. Please try again.';
        toast({
          title: 'Onboarding Failed',
          description: errorMessage,
          variant: 'destructive',
        });
        setIsLoading(false);
        return;
      }

      // Onboarding complete - redirect to dashboard
      toast({
        title: 'Onboarding Complete!',
        description: 'Welcome to Codeophobia! Your profile has been set up.',
      });

      // Update local storage to mark onboarding complete
      const authData = localStorage.getItem('codeophobia_auth');
      if (authData) {
        try {
          const parsed = JSON.parse(authData);
          localStorage.setItem('codeophobia_auth', JSON.stringify({
            ...parsed,
            user: {
              ...parsed.user,
              onboarding_complete: true,
            },
          }));
        } catch {}
      }

      setIsLoading(false);
      router.push('/');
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
    <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[--background] to-[--color-cream]">
      <GlowingCard>
        <div className="px-8 py-10 max-w-md w-full">
          {/* Stepper Navigation */}
          <div className="mb-8 flex justify-between items-center">
            {onboardingSteps.map((s, idx) => {
              const isActive = step === s.id;
              const isCompleted = step > s.id;
              const stepColor = isActive ? 'text-[--color-electric]' : (isCompleted ? 'text-[--color-electric]' : 'text-[--color-secondary-text]');
              const circleColor = isCompleted ? 'bg-[--color-electric]' : (isActive ? 'bg-[--color-electric]' : 'bg-transparent');
              const circleBorder = isCompleted ? 'border-[--color-electric]' : 'border-2 border-[--color-secondary-text]';

              return (
                <div key={s.id} className="flex items-center">
                  <div className="relative">
                    <div
                      className={`w-8 h-8 rounded-full ${circleColor} ${circleBorder} flex items-center justify-center`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-4 h-4 text-white absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2" />
                      ) : (
                        s.id
                      )}
                    </div>
                  </div>
                  {idx < onboardingSteps.length && (
                    <div className="w-12 h-px bg-[--color-border]" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Step Content */}
          <h1 className="text-xl font-bold text-[--color-deep] mb-2 text-center">
            {onboardingSteps[step - 1].title}
          </h1>

          {/* Step Descriptions */}
          <p className="text-[--color-secondary-text] text-sm text-center mb-6">
            {onboardingSteps[step - 1].description}
          </p>

          {/* Form Content Based on Current Step */}
          {step === 1 && (
            <form onSubmit={handleSubmit(onStep1Submit)} className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="full_name"
                  className="block text-sm font-medium text-[--color-primary-text]"
                >
                  Full name
                </label>
                <input
                  id="full_name"
                  type="text"
                  {...register('full_name', { required: 'Full name is required' })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[--color-border] dark:bg-slate-800 dark:border-[--color-secondary-text] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors"
                  placeholder="John Doe"
                  required
                />
                {errors.full_name && (
                  <p className="text-sm text-red-600">{errors.full_name.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg"
              >
                Next: Experience Level
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit(onStep2Submit)} className="space-y-4">
              <p className="text-[--color-secondary-text] text-sm mb-4">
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
                        : 'border-[--color-secondary-text] hover:border-[--color-electric] bg-[--color-cream]/50'
                      }`}
                      onClick={() => setValue('experience_level', level)}
                    >
                      <input
                        type="radio"
                        checked={selected}
                        onChange={() => {}}
                        className="w-4 h-4 text-[--color-electric] cursor-pointer"
                        name="experience_level"
                      />
                      <div className="flex-1">
                        <span className="font-medium capitalize">{level}</span>
                        <span className="text-xs opacity-50"> level</span>
                      </div>
                      <div
                        className={`w-3 h-3 rounded-full transition-colors ${selected
                          ? 'bg-[--color-electric]'
                          : 'bg-[--color-secondary-text]'
                        }`}
                      />
                    </label>
                  );
                })}
              </div>

              <div className="flex gap-3 justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-xl text-[--color-secondary-text] hover:text-[--color-electric] transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg"
                >
                  Next: Learning Interests
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmit(onStep3Submit)} className="space-y-4">
              <p className="text-[--color-secondary-text] text-sm mb-4">
                Choose topics you want to learn
              </p>

              <div className="space-y-2">
                {[
                  'python', 'javascript', 'databases',
                  'machine-learning', 'devops', 'security', 'data-science'
                ].map((interest) => {
                  const checked = watchedInterests.includes(interest);
                  return (
                    <label
                      key={interest}
                      className="flex items-center gap-3 px-4 py-2 rounded-full border border-[--color-border] hover:border-[--color-electric] cursor-pointer transition-all"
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
                      <span className="text-[--color-primary-text] select-none capitalize">{interest.replace('-', ' ')}</span>
                    </label>
                  );
                })}
              </div>

              <div className="flex gap-3 justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl text-[--color-secondary-text] hover:text-[--color-electric] transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={watchedInterests.length === 0}
                  onClick={() => setValue('learning_interests', watchedInterests, { shouldValidate: true })}
                  className="flex-1 px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </form>
          )}

          {step === 4 && (
            <form onSubmit={handleSubmit(onStep4Submit)} className="space-y-4">
              <p className="text-[--color-secondary-text] text-sm mb-4">
                Share your career objectives
              </p>

              <div className="space-y-2">
                {(() => {
                  // Default career goal options
                  const careerGoalOptions = [
                    'become-software-engineer',
                    'lead-engineering-team',
                    'data-analysis-profession',
                    'machine-learning-engineer',
                    'tech-entrepreneur',
                    'cybersecurity-specialist',
                  ];

                  return (
                    <div className="space-y-2">
                      {careerGoalOptions.map((goal) => {
                        const checked = watchedCareerGoals.includes(goal);
                        return (
                          <label
                            key={goal}
                            className="flex items-center gap-3 px-4 py-2 rounded-full border border-[--color-border] hover:border-[--color-electric] cursor-pointer transition-all"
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
                            <span className="text-[--color-primary-text] select-none capitalize">
                              {goal.replace(/-/g, ' ')}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="text-[--color-secondary-text] text-sm hover:text-[--color-electric] transition-colors"
                >
                  <span className="inline-flex items-center gap-1">
                    &larr; Back
                  </span>
                </button>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg"
              >
                Next: Weekly Commitment
              </button>
            </form>
          )}

          {step === 5 && (
            <form onSubmit={handleSubmit(onStep5Submit)} className="space-y-4">
              <p className="text-[--color-secondary-text] text-sm mb-4">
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
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[--color-border] dark:bg-slate-800 dark:border-[--color-secondary-text] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[--color-electric] focus:border-[--color-electric] transition-colors text-lg font-medium"
                  placeholder="5"
                  required
                />
                {errors.weekly_commitment_hours && (
                  <p className="text-sm text-red-600">{errors.weekly_commitment_hours.message}</p>
                )}
              </div>

              <div className="flex gap-3 justify-between">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-6 py-3 rounded-xl text-[--color-secondary-text] hover:text-[--color-electric] transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[--color-electric] to-[--color-cta-dark] hover:from-[--color-cta-primary] hover:to-[--color-cta-dark] transition-all shadow-lg"
                >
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
      </GlowingCard>
    </main>
  );
}