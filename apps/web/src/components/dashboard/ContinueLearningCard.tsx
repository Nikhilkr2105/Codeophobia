'use client';

import { Play, Clock, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

interface ContinueLearningCardProps {
  lesson?: {
    id: string;
    title: string;
    course: string;
    progress: number;
    timeRemaining?: string;
  };
}

const mockLesson = {
  id: '1',
  title: 'REST API Design Patterns',
  course: 'Web Development Fundamentals',
  progress: 65,
  timeRemaining: '15 min remaining',
};

export function ContinueLearningCard() {
  const lesson = mockLesson;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-[--card-bg] rounded-3xl p-6 lg:p-8 shadow-lg border border-border"
    >
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-foreground">Continue Learning</h3>
            <p className="text-secondary">Pick up where you left off</p>
          </div>
          <button className="px-4 py-2 rounded-xl bg-electric/10 text-electric hover:bg-electric/20 transition-colors">
            View All
          </button>
        </div>

        {/* Lesson Card */}
        <a
          href="/dashboard/roadmaps"
          className="group block bg-background rounded-2xl p-5 border border-border hover:border-electric/30 transition-all"
        >
          <div className="space-y-4">
            {/* Header with Course */}
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-electric/10 text-electric text-xs font-bold">
                {lesson.course}
              </span>
              <span className="text-xs text-tertiary">{lesson.timeRemaining}</span>
            </div>

            {/* Lesson Title */}
            <h4 className="text-lg font-semibold text-foreground group-hover:text-electric transition-colors">
              {lesson.title}
            </h4>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-tertiary">Progress</span>
                <span className="text-xs font-medium text-foreground">{lesson.progress}%</span>
              </div>
              <div className="w-full bg-border rounded-full h-2.5 overflow-hidden">
                <div
                  className="h-full bg-electric transition-all duration-300 group-hover:w-[70%]"
                  style={{ width: `${lesson.progress}%` }}
                />
              </div>
            </div>

            {/* Action Button */}
            <button className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-electric to-electric/80 hover:from-electric/90 hover:to-electric/70 text-white rounded-xl font-medium transition-all group">
              <Play className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <span>Continue Lesson</span>
            </button>
          </div>
        </a>
      </div>
    </motion.div>
  );
}