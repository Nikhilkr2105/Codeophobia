'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, ShieldCheck, Award, BookOpen, ArrowRight, Play, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export function EcosystemSection() {
  const pillars = [
    {
      icon: BookOpen,
      title: "Adaptive Roadmaps",
      subtitle: "Dynamic Skill Graphs",
      desc: "Forget rigid one-size-fits-all curricula. Codeophobia's graph engine maps your exact gaps and curates personalized learning paths based on real industry demands.",
      badge: "Foundation"
    },
    {
      icon: Terminal,
      title: "Engineering Simulator",
      subtitle: "Real Production Repos",
      desc: "Work inside simulated enterprise monorepos. Fix legacy concurrency bugs, optimize database query bottlenecks, and ship features under strict constraints.",
      badge: "Core Practice"
    },
    {
      icon: Cpu,
      title: "AI Mentor System",
      subtitle: "Socratic & 4-Level Guidance",
      desc: "Our AI mentor never writes code for you. It uses tiered Socratic questioning—from architectural hints to conceptual nudges—training your debugging stamina.",
      badge: "Cognitive Engine"
    },
    {
      icon: ShieldCheck,
      title: "Clean Code Review",
      subtitle: "Senior-Grade Analysis",
      desc: "Instant automated code review checking for SOLID principles, security vulnerabilities, O(n) efficiency, and maintainability before submission.",
      badge: "Quality Assurance"
    },
    {
      icon: Award,
      title: "Developer Passport",
      subtitle: "Verifiable Proof of Work",
      desc: "Earn cryptographic credentials and skill badges verified by your simulation achievements. Showcase your exact engineering competence to recruiters.",
      badge: "Credentials"
    }
  ];

  return (
    <section id="ecosystem" className="py-28 px-6 bg-[#FBFBFA] dark:bg-[#0A192F] text-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <span>Integrated Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif">
            The 5 Pillars of <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent font-sans">Codeophobia</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Every module is engineered to reinforce the others, creating a seamless loop from learning to simulation and verified mastery.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white dark:bg-slate-900/80 backdrop-blur-md rounded-3xl p-8 border border-black/10 dark:border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-black/5 dark:border-white/10">
                      {pillar.badge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-sky-500 dark:text-sky-400 uppercase tracking-wide">{pillar.subtitle}</div>
                    <h3 className="text-xl font-bold group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">{pillar.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-sky-600 dark:text-sky-400 font-medium">
                    <CheckCircle className="w-4 h-4" /> Active Module
                  </span>
                  <Link href="/dashboard" className="text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Try now <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}

          {/* Callout Card */}
          <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-8 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
                Ready to begin?
              </span>
              <h3 className="text-2xl font-extrabold leading-snug">Experience the Ecosystem Today</h3>
              <p className="text-sky-100 text-sm leading-relaxed">
                Dive straight into interactive coding sandboxes and test your mettle against real engineering scenarios.
              </p>
            </div>
            <div className="pt-6 relative z-10">
              <Link
                href="/dashboard"
                className="w-full py-3.5 bg-white text-[#0A192F] hover:bg-slate-100 font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                Launch Dashboard <Play className="w-4 h-4 fill-current" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
