'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WelcomeCard } from '@/components/dashboard/WelcomeCard';
import { LearningOverview } from '@/components/dashboard/LearningOverview';
import { ContinueLearningCard } from '@/components/dashboard/ContinueLearningCard';
import { RecommendedNextSteps } from '@/components/dashboard/RecommendedNextSteps';
import { DailyLearningGoal } from '@/components/dashboard/DailyLearningGoal';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { UpcomingChallenges } from '@/components/dashboard/UpcomingChallenges';
import { supabase } from '@/lib/supabase';

interface DashboardStats {
  xp: number;
  level: number;
  streak: number;
  completedLessons: number;
  totalLessons: number;
  quizzesPassed: number;
  challengesCompleted: number;
}

export default function DashboardPage() {
  const [user, setUser] = useState<{ name?: string; email?: string; onboarding_complete?: boolean }>();
  const [isLoading, setIsLoading] = useState(true);

  // Fetch user data from Supabase on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data: { session} } = await supabase.auth.getSession();
        if (session?.user?.user_metadata) {
          setUser({
            name: session.user.user_metadata.full_name,
            email: session.user.email,
            onboarding_complete: session.user.user_metadata.onboarding_complete,
          });
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  return (
    <main className="p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        {/* Welcome Card */}
        <WelcomeCard
          user={user}
        />

        {/* Stats Grid (Learning Overview + Daily Goal side by side) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <LearningOverview />

          <DailyLearningGoal />
        </motion.div>

        {/* Continue Learning + Recommended Next Steps */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <ContinueLearningCard />

          <RecommendedNextSteps />
        </motion.div>

        {/* Recent Activity + Upcoming Challenges */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <RecentActivity />

          <UpcomingChallenges />
        </motion.div>
      </motion.div>
    </main>
  );
}
