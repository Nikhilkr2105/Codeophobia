'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, BookOpen, Layers, Terminal, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export function AdaptiveRoadmapsSection() {
  const steps = [
    { title: "Foundation & Setup", desc: "Git workflows, modern tooling, environment hygiene.", status: "completed" },
    { title: "Component Architecture", desc: "Design systems, atomic structure, responsive layouts.", status: "active" },
    { title: "State & Data Flow", desc: "Server actions, caching, optimized database queries.", status: "locked" },
    { title: "Production Triage", desc: "Debugging concurrency issues, memory leaks, and CI failures.", status: "locked" }
  ];

  return (
    <section id="roadmaps" className="py-28 px-6 bg-white text-[#19183B]">
      <div className="max-w-7xl mx-auto space-y-20">

        <div className="text-center max-w-3xl mx-auto space-y-6">
          <span className="px-4 py-1.5 rounded-full bg-[#F9EBE0] text-[#0B5CB6] text-xs font-bold uppercase tracking-widest border border-[#C0DBE7]">
            Section 05 — Adaptive Roadmaps
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            A curriculum that <span className="text-[#00A9FF]">evolves with you.</span>
          </h2>
          <p className="text-lg md:text-xl text-[#373677] leading-relaxed">
            No rigid, linear video lists. Codeophobia’s dynamic skill dependency graph identifies your exact blind spots and builds a custom path forward.
          </p>
        </div>

        {/* Interactive Roadmap Preview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F9EBE0]/50 p-8 md:p-12 rounded-[36px] border border-[#C0DBE7]">

          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-3xl font-bold">Dynamic Skill Graph</h3>
            <p className="text-[#373677] leading-relaxed">
              Click any node in your engineering tree to explore prerequisites, take targeted challenges, and unlock advanced system design modules instantly.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B5CB6]">
                <CheckCircle2 className="w-5 h-5 text-[#00A9FF]" /> Live Sync
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#373677]">
                <GitBranch className="w-5 h-5 text-[#373677]" /> Dependency Aware
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.01 }}
                className={`p-6 rounded-[24px] border transition-all flex items-center justify-between ${
                  step.status === 'active'
                    ? 'bg-white border-[#00A9FF] shadow-lg shadow-[#00A9FF]/10'
                    : step.status === 'completed'
                    ? 'bg-white/60 border-[#C0DBE7] opacity-80'
                    : 'bg-white/30 border-black/5 opacity-50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    step.status === 'active' ? 'bg-[#00A9FF] text-white' : 'bg-[#F9EBE0] text-[#19183B]'
                  }`}>
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-[#19183B]">{step.title}</h4>
                    <p className="text-sm text-[#373677]">{step.desc}</p>
                  </div>
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                  step.status === 'active' ? 'bg-[#00A9FF]/10 text-[#00A9FF]' : 'bg-black/5 text-[#373677]'
                }`}>
                  {step.status}
                </span>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
