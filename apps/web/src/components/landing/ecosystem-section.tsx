'use client';

import { motion } from 'framer-motion';
import { GitBranch, BookOpen, Cpu, ShieldCheck, Trophy, Users, Settings } from 'lucide-react';

export function EcosystemSection() {
  const pillars = [
    {
      title: 'Engineering Simulator',
      desc: 'Real production repos with authentic bug reports, security vulnerabilities, and performance challenges',
      icon: GitBranch,
      gradient: 'from-cyan-500 to-blue-600',
      iconBg: 'bg-cyan-500',
      color: 'text-cyan-600',
    },
    {
      title: 'Socratic AI Mentor',
      desc: '4-level progressive hints that guide without giving answers. Independent thinking mode prevents dependency',
      icon: Cpu,
      gradient: 'from-emerald-500 to-teal-600',
      iconBg: 'bg-emerald-500',
      color: 'text-emerald-600',
    },
    {
      title: 'Adaptive Roadmaps',
      desc: 'Dynamic skill trees that evolve based on performance. Identifies blind spots and builds custom paths',
      icon: Settings,
      gradient: 'from-violet-500 to-indigo-600',
      iconBg: 'bg-violet-500',
      color: 'text-violet-600',
    },
    {
      title: 'AI Code Review',
      desc: 'Professional-grade code analysis with clean-code feedback, security checks, and optimization suggestions',
      icon: ShieldCheck,
      gradient: 'from-rose-500 to-pink-600',
      iconBg: 'bg-rose-500',
      color: 'text-rose-600',
    },
    {
      title: 'Professional Code Review',
      desc: 'Collaborative PR workflows with peer feedback, automated checks, and production merge simulation',
      icon: Users,
      gradient: 'from-amber-500 to-orange-600',
      iconBg: 'bg-amber-500',
      color: 'text-amber-600',
    },
    {
      title: 'Developer Playground',
      desc: 'Live Monaco editor with instant feedback, test runners, and git integration for hands-on practice',
      icon: BookOpen,
      gradient: 'from-lime-500 to-green-600',
      iconBg: 'bg-lime-500',
      color: 'text-lime-600',
    },
    {
      title: 'Developer Passport',
      desc: 'Verifiable credentials that prove your engineering skills to employers worldwide',
      icon: Trophy,
      gradient: 'from-fuchsia-500 to-purple-600',
      iconBg: 'bg-fuchsia-500',
      color: 'text-fuchsia-600',
    },
  ];

  return (
    <section id="ecosystem" className="py-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9EBE0] border border-[#C0DBE7] text-[#373677] dark:bg-slate-800 dark:border-[#373677] dark:text-slate-300 text-xs font-bold uppercase tracking-wider mb-4"
          >
            <Settings className="w-3.5 h-3.5 text-[#00A9FF]" />
            The Ecosystem
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-sans">
            A complete engineer <span className="bg-gradient-to-r from-[#00A9FF] to-[#0077CC] bg-clip-text text-transparent">development lifecycle</span>
          </h2>
          <p className="text-xl text-[#373677] dark:text-slate-300 leading-relaxed">
            From finding your first bug to shipping production code — every tool you need to become a confident engineer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-8 rounded-3xl border-2 border-[#C0DBE7] dark:border-[#373677] bg-white dark:bg-slate-800 hover:border-[#00A9FF]/30 transition-all"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6 ${pillar.iconBg} ${pillar.color} dark:bg-slate-700`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-sans">{pillar.title}</h3>
                <p className="text-[#373677] dark:text-slate-300 leading-relaxed text-sm">{pillar.desc}</p>

                {/* Hover overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient}/5 dark:${pillar.gradient}/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl`} />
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
            <Trophy className="w-5 h-5 text-[#00A9FF]" />
            <span className="text-[#373677] dark:text-slate-300 font-medium">Built for serious developers who want to ship real code</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}