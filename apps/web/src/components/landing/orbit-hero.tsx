'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Play, Terminal, Cpu, Award, BookOpen, ShieldCheck } from 'lucide-react';

export function OrbitHero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-12 pb-24 px-6 bg-[#FBFBFA] dark:bg-[#0A192F] text-slate-900 dark:text-white transition-colors">

      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-sky-500/10 dark:bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full text-center space-y-8 relative z-10">

        {/* Social Proof Creators Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/10 dark:border-white/15 shadow-sm mx-auto"
        >
          <div className="flex -space-x-2 overflow-hidden">
            <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-gradient-to-tr from-sky-400 to-blue-600 text-[10px] font-bold text-white flex items-center justify-center">A</div>
            <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-gradient-to-tr from-indigo-400 to-purple-600 text-[10px] font-bold text-white flex items-center justify-center">D</div>
            <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-gradient-to-tr from-emerald-400 to-teal-600 text-[10px] font-bold text-white flex items-center justify-center">S</div>
            <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-slate-800 text-[10px] font-bold text-white flex items-center justify-center">+</div>
          </div>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Trusted by 50,000+ developers worldwide.</span>
        </motion.div>

        {/* Cinematic Serif/Sans Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] max-w-4xl mx-auto font-serif"
        >
          A clearer mind <br />
          <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent font-sans">
            for a brighter developer.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans"
        >
          Codeophobia helps you break tutorial hell, master real-world engineering triage, and stay focused — all in one beautiful space.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <Link
            href="/onboarding"
            className="w-full sm:w-auto px-8 py-4 bg-black dark:bg-white text-white dark:text-[#0A192F] font-bold rounded-2xl shadow-xl hover:opacity-90 flex items-center justify-center gap-3 transition-all"
          >
            Get started free <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="#solution"
            className="w-full sm:w-auto px-8 py-4 bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-slate-800 dark:text-white font-semibold rounded-2xl border border-black/10 dark:border-white/10 flex items-center justify-center gap-2 transition-all"
          >
            <Play className="w-4 h-4 fill-current" /> Watch video
          </Link>
        </motion.div>

        {/* Orbit Cards & Central Graphic Visual Section (Matching 21st.dev style) */}
        <div className="relative pt-12 pb-16 flex items-center justify-center min-h-[480px]">

          {/* SVG Connecting Curves Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-300 dark:stroke-slate-700/60" fill="none" strokeWidth="1.5">
            <path d="M 220 240 Q 320 200 420 240" strokeDasharray="4 4" />
            <path d="M 780 240 Q 680 200 580 240" strokeDasharray="4 4" />
            <path d="M 300 360 Q 400 320 500 320" />
          </svg>

          {/* Central Hero Person / Code Graphic Box */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative z-20 w-72 sm:w-80 h-44 sm:h-52 rounded-3xl bg-gradient-to-tr from-slate-900 via-sky-950 to-blue-900 p-1 shadow-2xl overflow-hidden border border-white/20"
          >
            <div className="w-full h-full bg-slate-950/90 rounded-[22px] p-6 flex flex-col justify-between text-left">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-slate-400">simulated_repo.py</span>
                </div>
                <span className="text-[10px] bg-sky-500/20 text-sky-400 px-2 py-0.5 rounded font-mono">LIVE</span>
              </div>
              <div className="font-mono text-xs text-sky-200 space-y-1">
                <p className="text-slate-400"># Autonomous Triage</p>
                <p className="text-emerald-400">async def solve_bug():</p>
                <p className="pl-4 text-slate-300">return await ai_mentor.guide()</p>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-2">
                <span>4-Level Socratic AI</span>
                <span className="text-sky-400 font-semibold">Active Engine</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Card Left 1 */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute left-4 sm:left-12 top-10 sm:top-16 z-30 w-56 sm:w-64 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-black/10 dark:border-white/15 shadow-xl text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">Engineering Simulator</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Real production repos & bugs.</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Card Right 1 */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="absolute right-4 sm:right-12 top-10 sm:top-16 z-30 w-56 sm:w-64 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-black/10 dark:border-white/15 shadow-xl text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">Socratic AI Mentor</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Zero spoon-feeding, real rigor.</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Card Bottom Left */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="absolute left-8 sm:left-24 bottom-2 sm:bottom-6 z-30 w-52 sm:w-60 p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-black/10 dark:border-white/15 shadow-xl text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">Developer Passport</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Verifiable skill credentials.</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Card Bottom Right */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute right-8 sm:right-24 bottom-2 sm:bottom-6 z-30 w-52 sm:w-60 p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-black/10 dark:border-white/15 shadow-xl text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">Adaptive Roadmaps</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Personalized skill dependency graph.</p>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
