'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Clock, Users, Globe, Code, Play } from 'lucide-react';
import { VideoModal } from '@/components/landing/VideoModal';

export function FinalCtaSection() {
  const [isVideoModalOpen, setIsVideoModalOpen] = React.useState(false);

  const handleOpenVideoModal = () => {
    setIsVideoModalOpen(true);
  };

  const handleCloseVideoModal = () => {
    setIsVideoModalOpen(false);
  };
  const stats = [
    { value: '10M+', label: 'Lines of code practiced', icon: Code, color: 'text-[#00A9FF]' },
    { value: '250K+', label: 'Students trained', icon: Users, color: 'text-violet-500' },
    { value: '40%', label: 'Better job placement', icon: Globe, color: 'text-emerald-500' },
    { value: '15 min', label: 'To start learning', icon: Clock, color: 'text-amber-500' },
  ];

  return (
    <section className="relative py-32 px-6 bg-gradient-to-br from-[#19183B] via-[#0A192F] to-[#0A192F] text-white overflow-hidden">

      {/* Background Glows */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-[#00A9FF]/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <motion.div
          className="absolute top-1/3 left-1/4 w-60 h-60 bg-emerald-500/15 rounded-full blur-2xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10 space-y-10">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium"
        >
          <ShieldCheck className="w-4 h-4 text-[#00A9FF]" />
          <span>Start your engineering journey today</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] font-sans"
        >
          Ready to <span className="bg-gradient-to-r from-[#00A9FF] to-cyan-400 bg-clip-text text-transparent">engineer</span> confidently?
        </motion.h2>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
                className="text-center"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-2 ${stat.color} bg-white/10`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-sm text-white/70 mt-1">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="/signup"
            className="group inline-flex items-center justify-center w-full sm:w-auto px-12 py-4 bg-gradient-to-r from-[#00A9FF] to-cyan-500 text-white font-bold rounded-2xl shadow-2xl hover:from-[#00AAFF] hover:to-cyan-600 transition-all"
          >
            Start Free Trial
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            onClick={handleOpenVideoModal}
            className="group inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-white font-semibold rounded-2xl border-2 border-white/30 hover:bg-white/20 transition-all"
          >
            Watch Demo
            <Play className="w-5 h-5 ml-2" />
          </button>
          {isVideoModalOpen && (
            <VideoModal
              isOpen={isVideoModalOpen}
              onClose={handleCloseVideoModal}
              videoSrc="/videos/codeophobia-demo.mp4"
              videoTitle="Codeophobia Demo"
            />
          )}
        </motion.div>

        {/* Trust Elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-white/20"
        >
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-400" />
              7-day free trial
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Cancel anytime
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}