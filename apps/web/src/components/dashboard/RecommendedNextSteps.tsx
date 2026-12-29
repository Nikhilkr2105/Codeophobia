'use client';

import { Brain, Target, Lightbulb, Code2, Database, Settings, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface RecommendedNextStep {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  category: 'courses' | 'roadmaps' | 'projects' | 'mentor';
}

const recommendedSteps: RecommendedNextStep[] = [
  {
    title: 'REST API Design',
    description: 'Learn best practices for designing robust REST APIs',
    icon: Brain,
    href: '/dashboard/learn',
    category: 'courses',
  },
  {
    title: 'Build Your First App',
    description: 'Full-stack application with authentication and database',
    icon: Code2,
    href: '/dashboard/roadmaps',
    category: 'roadmaps',
  },
  {
    title: 'Database Mastery',
    description: 'SQL optimization and schema design patterns',
    icon: Database,
    href: '/dashboard/learn',
    category: 'courses',
  },
  {
    title: 'AI Mentor Session',
    description: 'Get personalized guidance on your learning path',
    icon: Lightbulb,
    href: '/dashboard/mentor',
    category: 'mentor',
  },
];

export function RecommendedNextSteps() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-[--card-bg] rounded-3xl p-6 lg:p-8 shadow-lg border border-border"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Recommended Next Steps</h3>
          <p className="text-secondary text-sm">Personalized for your learning path</p>
        </div>
        <button className="text-sm text-electric underline underline-offset-4 hover:underline transition-colors">
          View All
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {recommendedSteps.map((step, idx) => {
          const StepIcon = step.icon;
          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.05 + idx * 0.08 }}
              className="bg-background rounded-xl p-5 border border-border hover:border-electric/30 transition-all cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-electric/10 text-electric">
                <StepIcon className="w-5 h-5" />
              </div>

              <h4 className="text-sm font-medium text-foreground mb-2 line-clamp-1">
                {step.title}
              </h4>

              <p className="text-xs text-tertiary line-clamp-2">
                {step.description}
              </p>

              <a href={step.href} className="text-electric text-sm font-medium underline underline-offset-2 hover:underline transition-colors mt-2 block">
                Get Started
              </a>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}