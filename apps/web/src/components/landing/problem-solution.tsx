'use client';

import React from 'react';
import { AlertCircle, CheckCircle2, XCircle, Zap, ShieldAlert } from 'lucide-react';

export function ProblemSolutionSection() {
  const problems = [
    {
      title: "Tutorial Hell",
      desc: "Endlessly watching 10-hour build-along videos without retaining how to architect solutions independently."
    },
    {
      title: "Zero Real-World Triage",
      desc: "Never facing messy legacy codebases, cryptic production stack traces, or ambiguous product requirements."
    },
    {
      title: "Spoon-Fed Answers",
      desc: "Immediate copy-paste solutions prevent deep mental model formation and critical debugging stamina."
    }
  ];

  const solutions = [
    {
      title: "Immersive Engineering Simulators",
      desc: "Step into production-grade simulated repositories with realistic technical debt, PR reviews, and complex bug tickets."
    },
    {
      title: "4-Level Socratic AI Mentor",
      desc: "Never gives away the code. Guides you with architectural hints, leading questions, and conceptual breadcrumbs."
    },
    {
      title: "Verifiable Developer Passport",
      desc: "Earn cryptographically secure skill credentials and proof-of-work records that hiring managers actually trust."
    }
  ];

  return (
    <section id="solution" className="py-24 px-6 bg-[#070E18] relative overflow-hidden text-white">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold uppercase tracking-wider">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>The Traditional Developer Trap</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Why Standard Courses Leave You <span className="text-rose-400">Stranded</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Knowing syntax is not the same as engineering resilience. Here is how Codeophobia bridges the chasm between tutorials and senior competence.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">

          {/* Problem Card (The Trap) */}
          <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl p-8 border border-rose-500/20 shadow-2xl relative flex flex-col justify-between">
            <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 bg-rose-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
              The Old Way
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-400">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Passive Consumer Trap</h3>
                  <p className="text-xs text-rose-400">High tutorial hours, zero autonomous output</p>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                {problems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-4 rounded-2xl bg-rose-950/20 border border-rose-500/10">
                    <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-slate-500 text-center">
              Result: Imposter syndrome during real job interviews and coding tasks.
            </div>
          </div>

          {/* Solution Card (Codeophobia Way) */}
          <div className="bg-slate-900/80 backdrop-blur-md rounded-3xl p-8 border border-sky-500/30 shadow-2xl relative flex flex-col justify-between bg-gradient-to-b from-slate-900/90 to-sky-950/30">
            <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 bg-sky-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
              The Codeophobia Way
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-400">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Active Engineering Ecosystem</h3>
                  <p className="text-xs text-sky-400">Autonomous problem solving & Socratic rigor</p>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                {solutions.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-4 rounded-2xl bg-sky-950/30 border border-sky-500/20">
                    <CheckCircle2 className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-sky-300 text-center font-medium">
              Result: Unshakeable engineering intuition and verifiable portfolio credentials.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
