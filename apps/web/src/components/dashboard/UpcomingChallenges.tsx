'use client';

import { Target, Calendar, Shield, Check, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  deadline: string;
  completed: boolean;
  progress: number;
}

interface UpcomingChallengesProps {
  challenges?: Challenge[];
}

export function UpcomingChallenges({ challenges }: UpcomingChallengesProps) {
  const defaultChallenges: Challenge[] = [
    {
      id: '1',
      title: 'Security Challenge: SQL Injection',
      description: 'Learn to prevent SQL injection attacks in web applications',
      difficulty: 'intermediate',
      deadline: '2026-01-15',
      completed: false,
      progress: 0,
    },
    {
      id: '2',
      title: 'Performance Challenge: API Optimization',
      description: 'Optimize REST API response times by 50%',
      difficulty: 'intermediate',
      deadline: '2026-01-20',
      completed: false,
      progress: 0,
    },
    {
      id: '3',
      title: 'Authentication Challenge: OAuth 2.0',
      description: 'Implement OAuth 2.0 authorization flow',
      difficulty: 'advanced',
      deadline: '2026-01-25',
      completed: false,
      progress: 0,
    },
  ];

  const activeChallenges = challenges || defaultChallenges;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-[--card-bg] rounded-3xl p-6 lg:p-8 shadow-lg border border-border"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground">Upcoming Challenges</h3>
        <div className="text-sm text-tertiary">
          View all
        </div>
      </div>

      {activeChallenges.map((challenge) => (
        <motion.div
          key={challenge.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.05 + activeChallenges.indexOf(challenge) * 0.08 }}
          className="bg-background rounded-xl p-5 border border-border hover:border-electric/30 transition-all mb-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Target className={challenge.completed ? 'text-tertiary line-through' : 'text-electric'} />
                <span className={`font-medium text-foreground ${challenge.completed ? 'line-through text-tertiary' : 'text-electric'}`}>
                  {challenge.title}
                </span>
              </div>
              <p className="text-sm text-tertiary line-clamp-2">
                {challenge.description}
              </p>
            </div>

            <div className="flex flex-col gap-2 text-sm">
              <span className={`${difficultyColor(challenge.difficulty)} font-medium capitalize`}>
                {challenge.difficulty}
              </span>
              <div className="w-24 h-1.5 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-electric rounded-full transition-all duration-300"
                  style={{ width: `${challenge.progress}%` }}
                />
              </div>
              <span className="text-xs text-tertiary">
                {challenge.progress}%
              </span>
            </div>
          </div>

          {challenge.deadline && !challenge.completed && (
            <div className="mt-3 text-right">
              <span className="text-xs text-tertiary">Deadline:</span>
              <span className="font-medium text-electric">{challenge.deadline}</span>
            </div>
          )}

          {!challenge.completed && (
            <button
              className="mt-3 w-full text-electric text-sm font-medium underline underline-offset-2 hover:underline transition-colors"
            >
              Start Challenge
            </button>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}

function difficultyColor(difficulty: string) {
  switch (difficulty) {
    case 'beginner':
      return 'text-green-400';
    case 'intermediate':
      return 'text-electric';
    case 'advanced':
      return 'text-purple-400';
    default:
      return 'text-tertiary';
  }
}