'use client';

import { motion } from 'framer-motion';
import { AlertCircle, BookOpen, Cpu, HelpCircle, User, UserX } from 'lucide-react';

export function ProblemSection() {
  const problems = [
    {
      title: 'Endless Consumption',
      desc: 'Tutorial videos, docs, and articles without hands-on practice',
      icon: BookOpen,
      color: 'text-[#00A9FF]',
      bgColor: 'bg-[#F9EBE0]',
      borderColor: 'border-[#C0DBE7]',
    },
    {
      title: 'Zero Triage Practice',
      desc: 'No experience reading logs, debugging, or fixing real code issues',
      icon: UserX,
      color: 'text-[#0077CC]',
      bgColor: 'bg-[#F9EBE0]/70',
      borderColor: 'border-[#C0DBE7]',
    },
    {
      title: 'The AI Crutch',
      desc: 'Over-reliance on AI that generates answers instead of building skills',
      icon: Cpu,
      color: 'text-[#00A9FF]',
      bgColor: 'bg-[#F9EBE0]',
      borderColor: 'border-[#C0DBE7]',
    },
  ];

  return (
    <section id="problem" className="py-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9EBE0] border border-[#C0DBE7] text-[#373677] dark:bg-slate-800 dark:border-[#373677] dark:text-slate-300 text-xs font-bold uppercase tracking-wider mb-4"
          >
            <AlertCircle className="w-3.5 h-3.5 text-[#00A9FF]" />
            The Problem
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-sans">
            Traditional coding education leaves you <span className="bg-gradient-to-r from-[#00A9FF] to-[#0077CC] bg-clip-text text-transparent">unprepared</span>
          </h2>
          <p className="text-xl text-[#373677] dark:text-slate-300 leading-relaxed">
            You've consumed endless tutorials, but can you troubleshoot real bugs, design systems, or ship production code?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, idx) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`p-8 rounded-3xl border-2 ${problem.borderColor} ${problem.bgColor} dark:bg-slate-800 dark:border-[#373677]`}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6 ${problem.bgColor} dark:bg-slate-700`}>
                  <Icon className={`w-7 h-7 ${problem.color}`} />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-sans">{problem.title}</h3>
                <p className="text-[#373677] dark:text-slate-300 leading-relaxed">{problem.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#00A9FF]/10 to-[#0077CC]/10 border border-[#00A9FF]/20 dark:border-[#00A9FF]/30">
            <User className="w-5 h-5 text-[#00A9FF]" />
            <span className="text-[#373677] dark:text-slate-300 font-medium">2.3M developers hit this wall every year</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}