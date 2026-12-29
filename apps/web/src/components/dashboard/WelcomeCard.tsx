'use client';

import { useState } from 'react';
import { Award, Check, BookOpen, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

interface WelcomeCardProps {
  user?: {
    name?: string;
    email?: string;
    onboarding_complete?: boolean;
  };
  level?: number;
  xp?: number;
}

export function WelcomeCard({ user, level = 1, xp = 0 }: WelcomeCardProps) {
  const [showLevelUp] = useState(false);

  const displayName = user?.name?.split(' ')[0] || 'Learner';
  const nextLevelXp = level * 1000;
  const progress = Math.min(100, (xp / nextLevelXp) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-[--card-bg] to-[--background] rounded-3xl p-6 lg:p-8 shadow-lg border border-border"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Welcome Message */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-foreground">
            Welcome back, {displayName} 👋
          </h2>
          <p className="text-secondary">
            {user?.onboarding_complete
              ? 'Your development journey continues'
              : 'Complete your onboarding to unlock personalized learning'}
          </p>

          {/* XP & Level */}
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-electric/10 text-electric border border-electric/20 text-xs font-bold">
                <Award className="w-3 h-3 inline mr-1" />
                Level {level}
              </span>
              <span className="text-tertiary">{xp.toLocaleString()} XP</span>
            </div>
          </div>

          {/* Progress to Next Level */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-tertiary">
              <div className="w-24 h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-electric transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span>{nextLevelXp - xp} XP to next level</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        {!user?.onboarding_complete && (
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-electric/10 border border-electric/20 rounded-2xl p-4 flex items-center gap-3"
          >
            <Check className="w-5 h-5 text-electric" />
            <div>
              <p className="text-sm font-medium text-foreground">Onboarding Available</p>
              <p className="text-xs text-tertiary">Complete your profile for personalized recommendations</p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}