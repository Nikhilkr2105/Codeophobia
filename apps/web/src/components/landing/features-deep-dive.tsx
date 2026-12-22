'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code, BarChart3, Users, Lock, Globe, Zap, Star } from 'lucide-react';

export function FeaturesDeepDive() {
  const features = [
    {
      icon: Code,
      title: "Intelligent Terminal",
      desc: "AI-powered command suggestions and contextual help that learns from your codebase patterns.",
      gradient: "from-emerald-500 to-teal-400"
    },
    {
      icon: BarChart3,
      title: "Performance Insights",
      desc: "Real-time metrics on code efficiency, bundle size, and runtime performance.",
      gradient: "from-violet-500 to-fuchsia-400"
    },
    {
      icon: Users,
      title: "Collaborative Mode",
      desc: "Pair program with mentors and peers in shared simulation environments.",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: Lock,
      title: "Security Scanner",
      desc: "Automated vulnerability detection in your code as you type.",
      gradient: "from-rose-500 to-red-400"
    },
    {
      icon: Globe,
      title: "Global Network",
      desc: "Connect with developers from top tech companies worldwide.",
      gradient: "from-amber-500 to-orange-400"
    },
    {
      icon: Zap,
      title: "Lightning Sessions",
      desc: "Quick 15-minute coding challenges for daily practice.",
      gradient: "from-lime-500 to-green-400"
    }
  ];

  return (
    <section className="py-28 px-6 bg-white dark:bg-[#0A192F] text-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto space-y-16">

        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/5 dark:bg-white/5 text-slate-800 dark:text-slate-200 text-xs font-semibold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5" /> Deep Dive
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif">
            Advanced <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-white dark:to-slate-300 font-sans">Capabilities</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Each capability is designed to push your engineering skills beyond traditional tutorials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-black/5 dark:border-white/5 hover:border-slate-200 dark:hover:border-slate-800 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}