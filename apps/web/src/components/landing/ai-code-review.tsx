'use client';

import { motion } from 'framer-motion';
import { Shield, Code2, FileCode, CheckCircle2, ArrowRight, User, Users } from 'lucide-react';

export function AiCodeReviewSection() {
  const features = [
    {
      title: 'Security Scanning',
      desc: 'Detect OWASP Top 10 vulnerabilities, secrets, and injection risks in every commit',
      icon: Shield,
      gradient: 'from-rose-500 to-red-600',
    },
    {
      title: 'Clean Code Feedback',
      desc: 'Identify code smells, suggest improvements, and enforce team coding standards',
      icon: Code2,
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'PR Review Simulation',
      desc: 'Practice reviewing code changes, leave comments, and approve before merging',
      icon: Users,
      gradient: 'from-violet-500 to-indigo-600',
    },
    {
      title: 'Performance Analysis',
      desc: 'Spot memory leaks, bottlenecks, and opportunities for optimization',
      icon: FileCode,
      gradient: 'from-amber-500 to-orange-600',
    },
  ];

  return (
    <section id="review" className="py-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9EBE0] border border-[#C0DBE7] text-[#373677] dark:bg-slate-800 dark:border-[#373677] dark:text-slate-300 text-xs font-bold uppercase tracking-wider"
          >
            <Shield className="w-3.5 h-3.5 text-[#00A9FF]" />
            AI Code Review
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-sans"
          >
            Ship code you can <span className="bg-gradient-to-r from-[#00A9FF] to-[#0077CC] bg-clip-text text-transparent">trust.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-xl text-[#373677] dark:text-slate-300 leading-relaxed"
          >
            Professional-grade code review with security checks, clean-code feedback, and collaborative PR workflows.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:gridCols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-6 rounded-2xl border-2 border-[#C0DBE7] dark:border-[#373677] bg-white dark:bg-slate-800 hover:border-[#00A9FF]/30 transition-all"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-gradient-to-r ${feature.gradient} text-white`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2 font-sans">{feature.title}</h3>
                <p className="text-[#373677] dark:text-slate-300 text-sm leading-relaxed">{feature.desc}</p>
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
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#F9EBE0] border border-[#C0DBE7] text-[#373677] dark:bg-slate-800 dark:border-[#373677] dark:text-slate-300 text-xs font-semibold">
            <User className="w-4 h-4 text-[#00A9FF]" />
            <span>Practice with simulated PRs built from real open-source issues</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}