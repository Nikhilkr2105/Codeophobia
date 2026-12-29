'use client';

import { Clock, Check, Shield, Award, User, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ActivityItem {
  id: string;
  type: 'lesson' | 'quiz' | 'challenge' | 'project';
  title: string;
  description: string;
  time: string;
  completed: boolean;
}

const typeIcons: Record<string, LucideIcon> = {
  lesson: Clock,
  quiz: Check,
  challenge: Shield,
  project: Award,
};

export function RecentActivity() {
  const activities: ActivityItem[] = [
    {
      id: '1',
      type: 'lesson',
      title: 'Completed REST API Design lesson',
      description: 'Built CRUD endpoints with proper authentication',
      time: '2 hours ago',
      completed: true,
    },
    {
      id: '2',
      type: 'quiz',
      title: 'Passed Authentication Quiz',
      description: '8/10 questions correct',
      time: '5 hours ago',
      completed: true,
    },
    {
      id: '3',
      type: 'challenge',
      title: 'Started Security Challenge',
      description: 'SQL injection prevention',
      time: 'Yesterday',
      completed: false,
    },
    {
      id: '4',
      type: 'project',
      title: 'Built API Documentation',
      description: 'Generated OpenAPI spec for REST API',
      time: '2 days ago',
      completed: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-[--card-bg] rounded-3xl p-6 lg:p-8 shadow-lg border border-border"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground">Recent Activity</h3>
        <div className="text-sm text-tertiary">
          View all
        </div>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity, idx) => {
          const IconComponent = typeIcons[activity.type] || User;
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.05 + idx * 0.04 }}
              className="flex items-start gap-4 rounded-xl p-4 bg-background border border-border hover:border-electric/30 transition-all"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[--card-bg]">
                <IconComponent className="w-5 h-5 text-electric" />
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <h4 className="text-sm font-medium text-foreground line-clamp-1">
                  {activity.title}
                </h4>
                <p className="text-xs text-tertiary line-clamp-1">
                  {activity.description}
                </p>
              </div>

              <span className={`text-xs ${activity.completed ? 'text-electric' : 'text-tertiary'}`}>
                {activity.time}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}