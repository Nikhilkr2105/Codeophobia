'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, Code2, FileBadge, Rocket, ShieldCheck, Users } from 'lucide-react';

export function DeveloperPassportSection() {
  const badges = [
    {
      name: "Foundation",
      icon: Rocket,
      level: 1,
      earned: true,
      color: "bg-sky-500"
    },
    {
      name: "Architecture",
      icon: Code2,
      level: 2,
      earned: true,
      color: "bg-emerald-500"
    },
    {
      name: "Performance",
      icon: Award,
      level: 3,
      earned: true,
      color: "bg-violet-500"
    },
    {
      name: "Security",
      icon: ShieldCheck,
      level: 4,
      earned: true,
      color: "bg-rose-500"
    },
    {
      name: "Collaboration",
      icon: Users,
      level: 5,
      earned: false,
      color: "bg-slate-300 dark:bg-slate-600"
    },
    {
      name: "Leadership",
      icon: FileBadge,
      level: 6,
      earned: false,
      color: "bg-slate-300 dark:bg-slate-600"
    }
  ];

  return (
    <section className="py-28 px-6 bg-slate-100 dark:bg-[#0A192F] text-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto space-y-16">

        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" /> Verified Credentials
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif">
            Your <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent font-sans">Developer Passport</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Earn cryptographic credentials that prove your engineering skills to employers worldwide.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 to-emerald-500 rounded-full" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {badges.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative flex items-start gap-4"
                >
                  <div className="relative flex-shrink-0">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center ${badge.color} text-white shadow-lg transition-all`}>
                      <Icon className="w-6 h-6" />
                      <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200">
                        {badge.level}
                      </span>
                    </div>
                    {badge.earned && (
                      <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-sky-500/20 to-emerald-500/20 animate-pulse" />
                    )}
                  </div>

                  <div className="flex-1 bg-white dark:bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 border border-black/10 dark:border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold">{badge.name}</h3>
                      {badge.earned && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">
                      {badge.earned
                        ? "Mastered through 47 hours of hands-on simulation and review"
                        : "Complete the next milestone to earn this badge"}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl text-white font-bold shadow-xl hover:from-sky-600 hover:to-blue-700 transition-all"
          >
            <Award className="w-5 h-5" />
            <span>View Full Credential Portfolio</span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}