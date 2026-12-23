'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, ShieldCheck, BookOpen, GraduationCap, Brain, BarChart3 } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  const stats = [
    { value: '50K+', label: 'Developers Trained' },
    { value: '98.7%', label: 'Skill Retention' },
    { value: '4.9/5', label: 'Course Rating' },
    { value: '120+', label: 'Engineers Hired' },
  ];

  const technologies = [
    { name: 'Next.js', icon: 'N' },
    { name: 'TypeScript', icon: 'T' },
    { name: 'React', icon: 'R' },
    { name: 'Node.js', icon: 'N' },
    { name: 'Python', icon: 'P' },
    { name: 'AI/ML', icon: 'A' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-[#00A9FF]/10 dark:bg-[#00A9FF]/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#00A9FF]/10 dark:bg-[#00A9FF]/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>

      <div className="max-w-5xl mx-auto w-full text-center space-y-12 relative z-10">

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F9EBE0] border border-[#C0DBE7] text-[#373677] dark:bg-slate-800 dark:border-[#373677] dark:text-slate-300 text-xs font-semibold"
        >
          <Sparkles className="w-4 h-4 text-[#00A9FF]" />
          <span>Trusted by 50,000+ developers worldwide</span>
        </motion.div>

        {/* Cinematic Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] max-w-4xl mx-auto font-sans">
            Stop watching. <span className="bg-gradient-to-r from-[#00A9FF] via-[#0077CC] to-[#0055AA] bg-clip-text text-transparent">Start engineering.</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl sm:text-2xl text-[#373677] dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans"
        >
          Master real-world engineering through AI-powered mentorship, practical simulators, and verifiable skill-building — no more tutorial hell.
        </motion.p>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8"
        >
          {stats.map((stat, idx) => (
            <div key={stat.label} className="text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
                className="text-3xl font-bold text-[#00A9FF]"
              >
                {stat.value}
              </motion.div>
              <p className="text-sm text-[#373677] dark:text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="/signup"
            className="group inline-flex items-center justify-center w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#00A9FF] to-[#0077CC] text-white font-bold rounded-2xl shadow-xl hover:from-[#0088FF] hover:to-[#0066DD] shadow-[#00A9FF]/20 transition-all"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </a>
          <button className="group inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-[#19183B] dark:text-white font-semibold rounded-2xl border-2 border-[#C0DBE7] dark:border-[#373677] hover:bg-[#F9EBE0] dark:hover:bg-slate-800 transition-all">
            <Play className="w-5 h-5 mr-3" />
            Watch Demo
          </button>
        </motion.div>

        {/* Technology Tiles */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 pt-8"
        >
          {technologies.map((tech, idx) => (
            <motion.div
              key={tech.name}
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 rounded-xl bg-[#F9EBE0] border border-[#C0DBE7] dark:bg-slate-800 dark:border-[#373677] text-[#373677] dark:text-slate-300 text-sm font-medium"
            >
              <span className="font-bold text-[#00A9FF]">@{tech.icon}</span> {tech.name}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}