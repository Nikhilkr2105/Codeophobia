'use client';

import { motion } from 'framer-motion';
import { Bot, HelpCircle, Target, RefreshCw, BookOpen, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export function SocraticAiMentorSection() {
  const levels = [
    {
      level: 1,
      title: 'Guided Questions',
      desc: 'We ask "What do you notice about this error?" instead of "Add error handling"',
      icon: HelpCircle,
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      level: 2,
      title: 'Progressive Hints',
      desc: 'Hints that reveal more only when you acknowledge understanding',
      icon: BookOpen,
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      level: 3,
      title: 'Concept Mapping',
      desc: 'Visual diagrams connecting this problem to the bigger picture',
      icon: Target,
      gradient: 'from-violet-500 to-indigo-600',
    },
    {
      level: 4,
      title: 'Independent Mode',
      desc: 'Hints that teach strategies instead of giving solutions',
      icon: CheckCircle2,
      gradient: 'from-amber-500 to-orange-600',
    },
  ];

  return (
    <section id="mentor" className="py-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9EBE0] border border-[#C0DBE7] text-[#373677] dark:bg-slate-800 dark:border-[#373677] dark:text-slate-300 text-xs font-bold uppercase tracking-wider"
          >
            <Bot className="w-3.5 h-3.5 text-[#00A9FF]" />
            Socratic AI Mentor
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-sans"
          >
            Questions over answers. <span className="bg-gradient-to-r from-[#00A9FF] to-[#0077CC] bg-clip-text text-transparent">Strategies over solutions.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-xl text-[#373677] dark:text-slate-300 leading-relaxed"
          >
            Our 4-level mentorship system prevents AI dependency and builds genuine problem-solving skills.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {levels.map((level, idx) => {
            const Icon = level.icon;
            return (
              <motion.div
                key={level.level}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-6 rounded-2xl border-2 border-[#C0DBE7] dark:border-[#373677] bg-white dark:bg-slate-800 hover:border-[#00A9FF]/30 transition-all"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-gradient-to-r ${level.gradient} text-white`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl font-bold text-[#19183B] dark:text-white">L{level.level}</span>
                  <span className="text-xs font-medium text-[#373677] dark:text-slate-300">Level</span>
                </div>
                <h3 className="text-lg font-bold mb-2 font-sans">{level.title}</h3>
                <p className="text-[#373677] dark:text-slate-300 text-sm leading-relaxed">{level.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#F9EBE0] to-white border border-[#C0DBE7] dark:from-slate-800 dark:to-slate-900 dark:border-[#373677]">
            <AlertCircle className="w-5 h-5 text-[#00A9FF]" />
            <span className="text-[#373677] dark:text-slate-300 font-medium">Independent Thinking Mode prevents direct solution generation</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}