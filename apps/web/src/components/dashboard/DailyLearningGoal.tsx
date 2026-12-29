'use client';

import { Calendar, Clock, Sparkles, Target } from 'lucide-react';
import { motion } from 'framer-motion';

interface DailyLearningGoalStats {
  targetMinutes: number;
  completedMinutes: number;
  currentStreak: number;
  longestStreak: number;
  lessonsToday: number;
}

export function DailyLearningGoal() {
  const stats: DailyLearningGoalStats = {
    targetMinutes: 45,
    completedMinutes: 32,
    currentStreak: 7,
    longestStreak: 14,
    lessonsToday: 3,
  };

  const progressPercentage = (stats.completedMinutes / stats.targetMinutes) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-[--card-bg] rounded-3xl p-6 lg:p-8 shadow-lg border border-border"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {/* Learning Goal Card */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-foreground">Daily Learning Goal</h3>
            <span className="text-sm text-tertiary">On track</span>
          </div>

          <div className="bg-background rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-tertiary">Time spent</span>
              <span className="text-lg font-medium text-foreground">{stats.completedMinutes} min</span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div
                className="h-full bg-electric rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-xs text-tertiary">
              <span>{progressPercentage.toFixed(0)}% complete</span>
              <span>{stats.targetMinutes} min target</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-electric font-medium">{stats.currentStreak}</div>
              <div>Current streak</div>
            </div>
            <div>
              <div className="text-secondary">{stats.longestStreak}</div>
              <div>Longest streak</div>
            </div>
            <div>
              <div className="text-electric font-medium">{stats.lessonsToday}</div>
              <div>Lessons today</div>
            </div>
          </div>
        </div>

        {/* Quick Action */}
        <div className="rounded-2xl p-4 bg-electric/10 border border-electric/20">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-electric" />
            <div>
              <p className="font-medium text-foreground">Start a lesson</p>
              <p className="text-xs text-tertiary">Keep your streak alive</p>
            </div>
          </div>
          <button className="mt-2 w-full text-electric text-sm font-medium underline underline-offset-2 hover:underline transition-colors">
            Begin Lesson
          </button>
        </div>
      </div>

      {/* Progress Overview on larger screens */}
      <div className="lg:col-span-2 mt-6 lg:mt-0">
        <h4 className="text-semibold text-foreground mb-3">Progress This Week</h4>
        <div className="space-y-3">
          {Array.from({ length: 7 }, (_, i) => ({
            day: `Day ${i + 1}`,
            minutes: Math.floor(Math.random() * 60) + 15,
            completed: i < 5,
          })).map((day, idx) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.05 + idx * 0.06 }}
              className="flex items-center justify-between text-xs"
            >
              <span className={day.completed ? 'text-foreground' : 'text-tertiary'}>
                {day.day}: {day.minutes} min
              </span>
              <span className={day.completed ? 'text-electric' : 'text-tertiary'}>
                {day.completed ? '✓' : ''}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}