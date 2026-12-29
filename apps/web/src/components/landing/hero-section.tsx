'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import { VideoModal } from '@/components/landing/VideoModal';

export function HeroSection() {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const [isVideoModalOpen, setIsVideoModalOpen] = React.useState(false);

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleOpenVideoModal = () => {
    setIsVideoModalOpen(true);
  };

  const handleCloseVideoModal = () => {
    setIsVideoModalOpen(false);
  };

  // Left arc floating items with wide vertical spacing (Python at top, C++ in middle, Node.js at bottom)
  const leftFloatingIcons = [
    {
      name: 'Python',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C6.48 2 6 3.79 6 6v2h6V7h3c.55 0 1 .45 1 1v1H6c-2.21 0-4 1.79-4 4s1.79 4 4 4h1v-2c0-2.21 1.79-4 4-4h4V8c0-2.21-1.79-6-4-6h-2z" fill="#387EB8"/>
          <path d="M12 22c5.52 0 6-1.79 6-4v-2h-6v1h-3c-.55 0-1-.45-1-1v-1h12c2.21 0 4-1.79 4-4s-1.79-4-4-4h-1v2c0 2.21-1.79 4-4 4h-4v2c0 2.21 1.79 6 4 6h2z" fill="#FFE052"/>
        </svg>
      ),
      position: '-top-6 -left-12 sm:top-[-10px] sm:left-[-30px] lg:left-[-70px]',
      floatAnim: { y: [0, -10, 0], x: [0, 4, 0] },
      duration: 5.2,
      delay: 0.1
    },
    {
      name: 'C++',
      icon: (
        <svg className="w-6 h-6 text-[#00599C]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 14.5V12h-2.5v2.5H17V17h2.5v2.5H22V17h2.5v-2.5H22zM12 6c-3.3 0-6 2.7-6 6s2.7 6 6 6c1.7 0 3.2-.7 4.3-1.8l-2.1-2.1c-.6.6-1.4 1-2.2 1-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5c.8 0 1.6.4 2.2 1l2.1-2.1C15.2 6.7 13.7 6 12 6z"/>
        </svg>
      ),
      position: 'top-24 -left-16 sm:top-28 sm:left-[-50px] lg:left-[-110px]',
      floatAnim: { y: [0, 12, 0], x: [0, -5, 0] },
      duration: 6.4,
      delay: 0.3
    },
    {
      name: 'Node.js',
      icon: (
        <svg className="w-6 h-6 text-[#5FA04E]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm0 2.2l6.5 3.8v7.5L12 19.3 5.5 15.5V8L12 4.2zm0 3.8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
        </svg>
      ),
      position: 'top-56 -left-12 sm:top-60 sm:left-[-30px] lg:left-[-70px]',
      floatAnim: { y: [0, -10, 0], x: [0, 5, 0] },
      duration: 5.8,
      delay: 0.5
    }
  ];

  // Right arc floating items with wide vertical spacing (React at top, TypeScript in middle, Docker at bottom)
  const rightFloatingIcons = [
    {
      name: 'React',
      icon: (
        <svg className="w-6 h-6 text-[#00D8FF]" viewBox="0 0 115.3 100" fill="currentColor">
          <path d="M57.6 22.8c-15.8 0-28.7 1.8-37.4 5-3.3 1.2-5.7 2.6-7 4.1-1.4 1.7-2 3.7-2 5.9 0 2.2.7 4.2 2 5.9 1.3 1.5 3.7 2.9 7 4.1 8.7 3.2 21.6 5 37.4 5s28.7-1.8 37.4-5c3.3-1.2 5.7-2.6 7-4.1 1.4-1.7 2-3.7 2-5.9 0-2.2-.7-4.2-2-5.9-1.3-1.5-3.7-2.9-7-4.1-8.7-3.2-21.6-5-37.4-5zm0 13c14.2 0 26 1.5 33.6 4.1 2.2.8 3.7 1.6 4.5 2.5.8.9 1.2 1.9 1.2 3.1 0 1.2-.4 2.2-1.2 3.1-.8.9-2.3 1.7-4.5 2.5-7.6 2.6-19.4 4.1-33.6 4.1s-26-1.5-33.6-4.1c-2.2-.8-3.7-1.6-4.5-2.5-.8-.9-1.2-1.9-1.2-3.1 0-1.2.4-2.2 1.2-3.1.8-.9 2.3-1.7 4.5-2.5 7.6-2.6 19.4-4.1 33.6-4.1z" />
          <circle cx="57.6" cy="50" r="10" fill="#00D8FF" />
        </svg>
      ),
      position: '-top-6 -right-12 sm:top-[-10px] sm:right-[-30px] lg:right-[-70px]',
      floatAnim: { y: [0, -11, 0], x: [0, -4, 0] },
      duration: 5.5,
      delay: 0.2
    },
    {
      name: 'TypeScript',
      icon: (
        <svg className="w-6 h-6 text-[#3178C6]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21c.8 0 1.5.7 1.5 1.5v21c0 .8-.7 1.5-1.5 1.5h-21c-.8 0-1.5-.7-1.5-1.5v-21c0-.8.7-1.5 1.5-1.5zM13 16.5c0-.8.3-1.5.9-2.1.6-.6 1.4-1 2.3-1.3.9-.3 1.9-.7 2.8-1.2.9-.5 1.4-1.3 1.4-2.3 0-1-.4-1.8-1.3-2.3-.9-.6-2.1-.9-3.6-.9-1.5 0-2.7.3-3.6.9-.9.6-1.4 1.4-1.4 2.4h3c0-.4.2-.8.6-1.1.4-.3.9-.4 1.4-.4.6 0 1.1.1 1.4.3.4.2.6.6.6 1.1 0 .4-.2.7-.6.9-.4.2-1 .5-1.7.8-.7.3-1.5.7-2.3 1.1-.8.4-1.4 1-1.9 1.7-.5.7-.7 1.6-.7 2.7 0 1.2.4 2.1 1.2 2.8.8.7 1.9 1 3.2 1 1.4 0 2.5-.3 3.4-1 .9-.7 1.4-1.6 1.5-2.8h-3c0 .4-.2.8-.6 1.1-.4.3-.9.4-1.5.4-.6 0-1.1-.2-1.5-.5-.4-.3-.6-.7-.6-1.2zm-7.5-6.5h3v9h3v-9h3v-3h-9v3z"/>
        </svg>
      ),
      position: 'top-24 -right-16 sm:top-28 sm:right-[-50px] lg:right-[-110px]',
      floatAnim: { y: [0, 10, 0], x: [0, 5, 0] },
      duration: 6.1,
      delay: 0.4
    },
    {
      name: 'Docker',
      icon: (
        <svg className="w-6 h-6 text-[#2496ED]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 7h-2v2h2V7zm0-3h-2v2h2V4zm4 3h-2v2h2V7zm0-3h-2v2h2V4zm-8 3H7v2h2V7zm4 6h-2v2h2v-2zm-4 0H7v2h2v-2zm8 0h-2v2h2v-2zm-4-3h-2v2h2v-2zm7.7 2.3c-.2-.4-.6-.8-1.2-1-.1 0-.2-.1-.3-.1-.5-.2-1-.3-1.5-.4-1.1-.3-2.3-.5-3.5-.7-.4-.1-.8-.2-1.2-.2-1.3-.2-2.7-.3-4-.3h-.3c-1.4 0-2.8.1-4.2.3-1 .1-1.9.3-2.9.6-.5.1-1 .3-1.5.5-.3.1-.6.3-.9.5-.4.3-.6.7-.7 1.2 0 .4.1.8.3 1.2.2.4.5.7.9.9.4.2.9.3 1.4.4.8.2 1.6.3 2.5.4 0 0 .1 0 .2.1 2.3.3 4.6.4 7 .4 2.3 0 4.6-.1 6.9-.4.9-.1 1.7-.2 2.5-.4.5-.1 1-.2 1.4-.4.4-.2.7-.5.9-.9.2-.4.3-.8.3-1.2 0-.2 0-.5-.1-.7z"/>
        </svg>
      ),
      position: 'top-56 -right-12 sm:top-60 sm:right-[-30px] lg:right-[-70px]',
      floatAnim: { y: [0, -9, 0], x: [0, -5, 0] },
      duration: 5.0,
      delay: 0.6
    }
  ];

  const allIcons = [...leftFloatingIcons, ...rightFloatingIcons];

  return (
    <section id="hero" className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden pt-20 pb-24 px-4 sm:px-6 bg-[#FBFBFA] dark:bg-slate-950 text-[#19183B] dark:text-white transition-colors">

      {/* Interactive Mouse Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 169, 255, 0.08), transparent 80%)`,
        }}
      />

      {/* Premium Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        {/* Floating Glassy Blobs */}
        <motion.div
          className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-[100px]"
          animate={{
            x: [0, 30, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-[100px]"
          animate={{
            x: [0, -40, 0],
            y: [0, -60, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto w-full text-center space-y-10 relative z-10 px-4 sm:px-8 mt-12 sm:mt-16">

        {/* Main Hero Wrapper with ARC Arranged Floating Badges */}
        <div className="relative py-4 min-h-[220px] sm:min-h-[260px] flex items-center justify-center">

          {/* Background Decorative Arc */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-blue-500/5 rounded-full pointer-events-none hidden md:block" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-blue-500/5 rounded-full pointer-events-none hidden md:block" />

          {/* Left & Right Arc Floating Badges */}
          {allIcons.map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: item.floatAnim.y,
                x: item.floatAnim.x
              }}
              transition={{
                opacity: { duration: 0.5, delay: item.delay },
                scale: { duration: 0.5, delay: item.delay },
                y: { duration: item.duration, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
                x: { duration: item.duration * 1.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
              }}
              whileHover={{
                scale: 1.12,
                y: -6,
                boxShadow: '0 20px 25px -5px rgba(0, 169, 255, 0.25), 0 8px 10px -6px rgba(0, 169, 255, 0.2)',
                transition: { duration: 0.2, ease: 'easeOut' }
              }}
              className={`hidden md:flex absolute ${item.position} z-20 items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/90 shadow-md hover:border-[#00A9FF]/50 dark:hover:border-[#00A9FF]/50 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold cursor-pointer select-none transition-colors`}
            >
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-700/80 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <span className="font-semibold text-slate-700 dark:text-slate-200">{item.name}</span>
            </motion.div>
          ))}

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight leading-[1] font-sans max-w-4xl mx-auto z-10"
          >
            Stop guessing. <br />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400 bg-clip-text text-transparent">
                Start engineering.
              </span>
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
                className="absolute bottom-2 left-0 h-1.5 bg-blue-500/20 rounded-full -z-10"
              />
            </span>
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg sm:text-2xl text-[#373677] dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-sans font-medium"
        >
          Master real-world engineering through immersive simulation. No tutorials, just deep-tech challenges and AI-guided mastery.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6"
        >
          <Link
            href="/signup"
            className="group relative inline-flex items-center justify-center w-full sm:w-auto px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black rounded-2xl shadow-2xl transition-all hover:scale-105 active:scale-95 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10 flex items-center">
              Enter Simulator
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <span className="text-sm text-white/80 font-medium mt-1">No card needed</span>
          <button
            onClick={handleOpenVideoModal}
            className="group inline-flex items-center justify-center w-full sm:w-auto px-10 py-5 text-[#19183B] dark:text-white font-bold rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm transition-all text-lg"
          >
            <Play className="w-5 h-5 mr-3 fill-current text-blue-500" />
            Watch Demo
          </button>
        </motion.div>

      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={handleCloseVideoModal}
        videoSrc="/videos/codeophobia-demo.mp4"
        videoTitle="Codeophobia Demo"
      />
    </section>
  );
}
