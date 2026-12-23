'use client';

import { motion } from 'framer-motion';
import { Play, Award, BarChart3, CheckCircle2, BookOpen, Clock, Target } from 'lucide-react';

export function SmartLearningPlayerSection() {
  const stats = [
    { label: 'Courses Completed', value: '1,247', icon: CheckCircle2, color: 'text-emerald-500' },
    { label: 'Hours Practiced', value: '84,000+', icon: Clock, color: 'text-[#00A9FF]' },
    { label: 'Success Rate', value: '92.3%', icon: Target, color: 'text-violet-500' },
    { label: 'Active Learners', value: '42,000', icon: BookOpen, color: 'text-amber-500' },
  ];

  return (
    <section id="player" className="py-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Content Side */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9EBE0] border border-[#C0DBE7] text-[#373677] dark:bg-slate-800 dark:border-[#373677] dark:text-slate-300 text-xs font-bold uppercase tracking-wider"
            >
              <Play className="w-3.5 h-3.5 text-[#00A9FF]" />
              Smart Learning Player
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-sans"
            >
              Learn with <span className="bg-gradient-to-r from-[#00A9FF] to-[#0077CC] bg-clip-text text-transparent">intelligently guided practice</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-xl text-[#373677] dark:text-slate-300 leading-relaxed"
            >
              Our adaptive learning engine adjusts difficulty in real-time, identifies knowledge gaps, and delivers targeted practice that builds actual skills — not just completion badges.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 pt-4"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-[#00A9FF]">89%</div>
                <p className="text-sm text-[#373677] dark:text-slate-400">Skill Retention</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-violet-500">3.2x</div>
                <p className="text-sm text-[#373677] dark:text-slate-400">Fewer Practice Hours</p>
              </div>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <div className="space-y-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#F9EBE0]/50 dark:bg-slate-800 border border-[#C0DBE7] dark:border-[#373677]"
                >
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-700 shadow">
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#19183B] dark:text-white">{stat.value}</div>
                    <p className="text-sm text-[#373677] dark:text-slate-300">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}