'use client';

import { BookOpen, Award, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface LearningOverviewProps {
  stats?: {
    courses: number;
    lessonsCompleted: number;
    totalLessons: number;
    quizzesPassed: number;
    projectsCompleted: number;
  };
}

const statItems = [
  {
    title: 'Courses Completed',
    value: 5,
    icon: BookOpen,
    color: 'text-electric',
    bgColor: 'bg-electric/10',
  },
  {
    title: 'Lessons Mastered',
    value: 24,
    icon: Award,
    color: 'text-electric',
    bgColor: 'bg-electric/10',
  },
  {
    title: 'Quizzes Passed',
    value: 18,
    icon: Check,
    color: 'text-electric',
    bgColor: 'bg-electric/10',
  },
  {
    title: 'Active Mentors',
    value: 3,
    icon: Users,
    color: 'text-electric',
    bgColor: 'bg-electric/10',
  },
];

function Check() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function LearningOverview({ stats }: LearningOverviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-[--card-bg] rounded-3xl p-6 lg:p-8 shadow-lg border border-border"
    >
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-1">Learning Overview</h3>
          <p className="text-secondary">Your progress across all learning areas</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 + idx * 0.05 }}
                className="bg-background rounded-2xl p-4 text-center"
              >
                <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center ${item.bgColor} ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-foreground">{item.value}</p>
                  <p className="text-xs text-tertiary">{item.title}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Completion Progress */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-medium text-foreground">Course Completion</p>
              <p className="text-xs text-tertiary">6 of 12 courses completed</p>
            </div>
            <span className="text-sm font-bold text-electric">50%</span>
          </div>
          <div className="w-full bg-border rounded-full h-2.5 overflow-hidden">
            <div className="h-full bg-electric rounded-full" style={{ width: '50%' }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}