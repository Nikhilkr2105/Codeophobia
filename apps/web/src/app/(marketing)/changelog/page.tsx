'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';
import { Calendar, Rocket, Sparkles, Shield, Zap, ChevronRight, GitBranch } from 'lucide-react';
import Link from 'next/link';

const changelogData = [
  {
    version: 'v1.2.0',
    date: 'December 24, 2026',
    title: 'The AI Engineering Revolution',
    description: 'We\'ve completely rebuilt the core engine of Codeophobia to support real-time Socratic mentoring and a more immersive simulator experience.',
    category: 'Major Release',
    icon: <Rocket className="w-5 h-5" />,
    color: 'bg-blue-500',
    items: [
      'Introduced Socratic AI Mentor with real-time voice interaction',
      'New High-Fidelity Engineering Simulator for Distributed Systems',
      'Advanced Adaptive Roadmaps that learn from your mistakes',
      'Redesigned Developer Passport with verifiable skill proofs'
    ],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800'
  },
  {
    version: 'v1.1.5',
    date: 'December 10, 2026',
    title: 'Enhanced Security & Skill Validation',
    description: 'Security is at the heart of engineering. We\'ve added new security tracks and enhanced our skill validation system.',
    category: 'Feature',
    icon: <Shield className="w-5 h-5" />,
    color: 'bg-emerald-500',
    items: [
      'New "Security First" curriculum for Backend tracks',
      'Encrypted skill verification on the Developer Passport',
      'Improved IDE-level performance in the browser simulator',
      'Added support for Docker-in-Docker learning environments'
    ]
  },
  {
    version: 'v1.1.0',
    date: 'November 28, 2026',
    title: 'Community & Collaboration',
    description: 'Engineering is a team sport. This update focuses on making learning more collaborative.',
    category: 'Improvement',
    icon: <Sparkles className="w-5 h-5" />,
    color: 'bg-purple-500',
    items: [
      'Pair Programming mode in Engineering Simulator',
      'Public profiles for Developer Passports',
      'New "Challenge of the Week" with global leaderboard',
      'Integration with GitHub for project synchronization'
    ]
  },
  {
    version: 'v1.0.8',
    date: 'November 15, 2026',
    title: 'Performance Optimization',
    description: 'Making sure Codeophobia runs as fast as your code should.',
    category: 'Optimization',
    icon: <Zap className="w-5 h-5" />,
    color: 'bg-amber-500',
    items: [
      'Reduced initial bundle size by 40%',
      'Optimized Monaco Editor load times',
      'Improved mobile responsiveness for Roadmaps',
      'Bug fixes in the Python execution environment'
    ]
  }
];

export default function ChangelogPage() {
  return (
    <main className="min-h-screen bg-[#FBFBFA] dark:bg-slate-900 transition-colors selection:bg-blue-100 dark:selection:bg-blue-900">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-blue-50/50 to-transparent dark:from-blue-900/10 pointer-events-none" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-blue-200/30 dark:bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-48 -left-24 w-80 h-80 bg-purple-200/20 dark:bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"
        />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold tracking-wider uppercase mb-6">
              <Rocket className="w-3.5 h-3.5" />
              Product Updates
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-[#19183B] dark:text-white tracking-tight mb-6">
              What&apos;s new in <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Codeophobia</span>
            </h1>
            <p className="text-lg text-[#373677] dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              New features, improvements, and fixes. Stay updated with the evolution of the ultimate engineering simulator.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Changelog Feed */}
      <section className="pb-32 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -translate-x-1/2 hidden md:block" />

            <div className="space-y-24">
              {changelogData.map((update, index) => (
                <motion.div
                  key={update.version}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start"
                >
                  {/* Timeline Dot (Desktop) */}
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-[#FBFBFA] dark:border-slate-900 bg-blue-500 shadow-sm z-10 hidden md:block" />

                  {/* Date & Version Side */}
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end md:text-right' : 'md:order-2 md:items-start md:text-left'}`}>
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 mb-2">
                      <Calendar className="w-4 h-4" />
                      {update.date}
                    </div>
                    <div className="text-2xl font-black text-[#19183B] dark:text-white mb-4">
                      {update.version} — {update.title}
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#373677] dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700">
                      <span className={`w-2 h-2 rounded-full ${update.color}`} />
                      {update.category}
                    </div>
                  </div>

                  {/* Content Card Side */}
                  <div className={`${index % 2 === 0 ? 'md:order-2' : ''}`}>
                    <div className="group relative p-8 rounded-3xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 shadow-sm hover:shadow-xl hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all duration-500 overflow-hidden">
                      {/* Hover Gradient Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                      <p className="text-[#373677] dark:text-slate-300 leading-relaxed mb-6 relative z-10">
                        {update.description}
                      </p>

                      {update.image && (
                        <div className="mb-6 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700 relative z-10">
                          <img src={update.image} alt={update.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                      )}

                      <ul className="space-y-3 relative z-10">
                        {update.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-[#373677]/80 dark:text-slate-400">
                            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 relative z-10">
                        <Link href="#" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 group/link">
                          Read full release notes
                          <ChevronRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 p-12 rounded-[3rem] bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-center relative overflow-hidden group"
          >
            {/* Animated background patterns */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black mb-6">Want to ship faster?</h2>
              <p className="text-slate-300 dark:text-slate-600 mb-8 max-w-xl mx-auto">
                Join 2,000+ developers building the future of engineering with Codeophobia. Start your journey today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/signup"
                  className="px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all scale-100 hover:scale-105 active:scale-95"
                >
                  Start Engineering Now
                </Link>
                <Link
                  href="https://github.com"
                  className="flex items-center gap-2 px-8 py-4 bg-white/10 dark:bg-slate-100 hover:bg-white/20 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-bold rounded-2xl backdrop-blur-sm transition-all"
                >
                  <GitBranch className="w-5 h-5" />
                  Star on GitHub
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
