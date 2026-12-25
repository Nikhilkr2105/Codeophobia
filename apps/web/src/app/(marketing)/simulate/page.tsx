'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  FolderCode,
  Mic,
  Cpu,
  CircuitBoard,
  Shield,
  Lightbulb,
  GraduationCap,
  Download,
  Upload
} from 'lucide-react';
import Link from 'next/link';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

interface SimulatorStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  progress: number;
}

const roadmapSteps: SimulatorStep[] = [
  {
    id: 1,
    title: 'Select Your Stack',
    description: 'Choose Python, C++, Node.js, or Docker environments to master.',
    icon: <FolderCode className="w-5 h-5" />,
    color: 'bg-blue-500',
    progress: 0.2
  },
  {
    id: 2,
    title: 'Write Code',
    description: 'Interactive Monaco editor with real-time syntax checking and AI hints.',
    icon: <Lightbulb className="w-5 h-5" />,
    color: 'bg-emerald-500',
    progress: 0.4
  },
  {
    id: 3,
    title: 'Run & Test',
    description: 'Execute code in isolated sandbox with automatic error detection.',
    icon: <Cpu className="w-5 h-5" />,
    color: 'bg-amber-500',
    progress: 0.6
  },
  {
    id: 4,
    title: 'AI Review',
    description: 'Socratic mentor reviews your code with progressive hints and explanations.',
    icon: <Mic className="w-5 h-5" />,
    color: 'bg-purple-500',
    progress: 0.8
  },
  {
    id: 5,
    title: 'Get Credentials',
    description: 'Developer Passport with verifiable skill proofs you can share.',
    icon: <GraduationCap className="w-5 h-5" />,
    color: 'bg-green-500',
    progress: 1.0
  }
];

export default function EngineeringSimulatorPage() {
  return (
    <main className="min-h-screen bg-[#FBFBFA] dark:bg-slate-900 transition-colors">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-24 pb-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-slate-900 to-slate-50 dark:from-slate-500 dark:to-slate-100 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl lg:text-8xl font-black tracking-tight text-[#19183B] mb-6"
          >
            Engineer Your Future.
          </motion.h1>
          <p className="text-lg text-[#373677] dark:text-slate-400 mb-8 max-w-xl">
            Build real-world projects in a live coding environment with AI-guided mentorship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/signup"
              className="relative inline-flex items-center justify-center px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black rounded-2xl shadow-2xl transition-all hover:scale-105 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center">
                Start Engineering
                <svg className="w-5 h-5 ml-2 -mr-0.5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
            <div className="relative inline-flex items-center justify-center px-8 py-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl text-white font-bold">
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12l4 4L16 8"/>
              </svg>
              Watch Demo
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Simulator */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6">

          {/* Progress Indicator */}
          <div className="relative -bottom-4 left-1/2 -translate-x-1/2 w-full max-w-7xl space-y-6">
            {roadmapSteps.map((step) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: step.id <= 3 ? -20 : 20, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: roadmapSteps.indexOf(step) * 0.1 }}
                className="flex items-center gap-8"
              >
                {/* Progress Bar Connection */}
                <motion.div
                  key={`conn-${step.id}`}
                  animate={{
                    width: `${step.progress * 100}%`,
                    backgroundColor: step.id <= 3 ? 'blue' : 'purple'
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-blue-500 to-indigo-500"
                />

                {/* Step Circle */}
                <div className="relative w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl">
                  <motion.span
                    initial={{ rotate: 0, opacity: 0 }}
                    animate={{ rotate: 360, opacity: 1 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 bg-blue-500/20 rounded-full"
                  />
                  <div className="relative w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 shadow-2xl">
                    <motion.span
                      className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white"
                    >
                      {step.id}
                    </motion.span>
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Code Editor */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: Code Editor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  <Download className="w-4 h-4 mr-2" /> Editor
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                  Interactive editor with syntax highlighting for Python, C++, Node.js, TypeScript
                </p>
              </div>
              <div className="h-[400px] w-full bg-slate-950 dark:bg-slate-950 p-6">
                <pre className="text-xs font-mono text-slate-100 dark:text-slate-900 leading-relaxed">
{`export function helloWorld() {
  console.log('Hello, Codeophobia!');

  // Try running this in the simulator!
  const result = compileAndRun();
  return result;
}`}
                </pre>
              </div>
            </motion.div>

            {/* Right: Features */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  <Mic className="w-4 h-4 mr-2" /> AI Mentor
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                  Socratic-style hints, never just answers. Progressive disclosure.
                </p>
              </div>
              <ul className="p-6 space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-3 h-3 rounded-full bg-blue-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white">Real-time Code Review</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                      Get instant feedback on your code quality and best practices.
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pt-24 pb-12 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 dark">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Ready to Engineer Your Future?
            </h2>
            <p className="text-slate-400 dark:text-slate-600 mb-8 max-w-xl mx-auto">
              Join thousands of developers mastering engineering through immersive simulation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="relative inline-flex items-center justify-center px-10 py-5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all scale-100 hover:scale-105 active:scale-95"
              >
                Start My Engineering Journey
                <svg className="w-5 h-5 ml-2 -mr-0.5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <div className="relative inline-flex items-center justify-center px-10 py-5 bg-white/10 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl text-white font-bold">
                Try Free
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}