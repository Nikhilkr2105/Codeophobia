'use client';

import { motion } from 'framer-motion';
import { Bug, GitBranch, Shield, BarChart3, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';

export function EngineeringSimulatorSection() {
  const missions = [
    {
      title: 'Production Outage',
      desc: 'Debug a midnight production issue with 500 errors, memory leaks, and log analysis',
      difficulty: 'Critical',
      tags: ['Debugging', 'Performance', 'Logs'],
      stats: '62% completion',
      gradient: 'from-rose-500 to-red-600',
    },
    {
      title: 'Security Audit',
      desc: 'Find and fix 15 vulnerabilities in a legacy codebase, from SQLi to XSS',
      difficulty: 'Expert',
      tags: ['Security', 'Audit', 'Remediation'],
      stats: '48% completion',
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      title: 'Performance Optimization',
      desc: 'Profile and optimize a slow API endpoint serving 1M+ requests daily',
      difficulty: 'Advanced',
      tags: ['Profiling', 'Optimization', 'Metrics'],
      stats: '71% completion',
      gradient: 'from-emerald-500 to-teal-600',
    },
  ];

  return (
    <section id="simulator" className="py-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9EBE0] border border-[#C0DBE7] text-[#373677] dark:bg-slate-800 dark:border-[#373677] dark:text-slate-300 text-xs font-bold uppercase tracking-wider"
          >
            <Bug className="w-3.5 h-3.5 text-[#00A9FF]" />
            Engineering Simulator
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-sans"
          >
            Real code. Real bugs. <span className="bg-gradient-to-r from-[#00A9FF] to-[#0077CC] bg-clip-text text-transparent">Real consequences.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-xl text-[#373677] dark:text-slate-300 leading-relaxed"
          >
            Practice with authentic production codebases, simulated bug reports, and real-world engineering challenges.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {missions.map((mission, idx) => {
            return (
              <motion.div
                key={mission.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-8 rounded-3xl border-2 border-[#C0DBE7] dark:border-[#373677] bg-white dark:bg-slate-800 hover:border-[#00A9FF]/30 transition-all"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6 bg-gradient-to-r ${mission.gradient} text-white`}>
                  <Bug className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-sans">{mission.title}</h3>
                <p className="text-[#373677] dark:text-slate-300 leading-relaxed text-sm mb-4">{mission.desc}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {mission.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F9EBE0] text-[#373677] dark:bg-slate-700 dark:text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#C0DBE7] dark:border-[#373677]">
                  <div className="text-sm text-[#373677] dark:text-slate-300">
                    <span className="font-medium">Difficulty:</span> {mission.difficulty}
                  </div>
                  <div className="text-sm text-[#373677] dark:text-slate-300">
                    <span className="font-medium">Completion:</span> {mission.stats}
                  </div>
                </div>

                <button className={`mt-6 w-full py-3 rounded-xl font-medium bg-gradient-to-r ${mission.gradient} text-white hover:opacity-90 transition-all flex items-center justify-center gap-2`}>
                  Start Mission
                  <ArrowRight className="w-4 h-4" />
                </button>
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
            <Shield className="w-4 h-4 text-[#00A9FF]" />
            <span>All code runs in secure, isolated environments with resource limits</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}