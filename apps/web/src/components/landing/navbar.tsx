'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';

/**
 * Brand Avatar - displays user photo as brand icon
 */
const BrandIcon = () => (
  <img
    src="/brand-avatar.jpg"
    alt="Brand Avatar"
    className="w-9 h-9 rounded-xl object-cover shadow-md"
  />
);

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FBFBFA]/80 dark:bg-[#0A192F]/80 backdrop-blur-md border-b border-black/5 dark:border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Brand - uses brand SVG matching favicon */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <BrandIcon />
          <span className="font-extrabold text-lg tracking-tight text-black dark:text-white">Codeophobia</span>
        </Link>

        {/* Center Pill Navigation (21st.dev style) */}
        <nav className="hidden md:flex items-center gap-1 px-4 py-1.5 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/5 dark:border-white/10 text-sm font-medium text-slate-700 dark:text-slate-300">
          <Link href="#features" className="px-4 py-1.5 rounded-full hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/15 transition-all">Features</Link>
          <Link href="#solution" className="px-4 py-1.5 rounded-full hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/15 transition-all">How it works</Link>
          <Link href="#ecosystem" className="px-4 py-1.5 rounded-full hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/15 transition-all">Ecosystem</Link>
          <Link href="#passport" className="px-4 py-1.5 rounded-full hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/15 transition-all">Passport</Link>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/onboarding"
            className="px-5 py-2.5 bg-black dark:bg-white text-white dark:text-[#0A192F] font-semibold rounded-full text-sm shadow-lg hover:opacity-90 transition-all flex items-center gap-2"
          >
            Get the app <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-800 dark:text-slate-200"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#FBFBFA] dark:bg-[#0A192F] border-b border-black/10 dark:border-white/10 px-6 py-6 space-y-4"
        >
          <Link href="#features" onClick={() => setIsOpen(false)} className="block text-slate-700 dark:text-slate-300 py-2">Features</Link>
          <Link href="#solution" onClick={() => setIsOpen(false)} className="block text-slate-700 dark:text-slate-300 py-2">How it works</Link>
          <Link href="#ecosystem" onClick={() => setIsOpen(false)} className="block text-slate-700 dark:text-slate-300 py-2">Ecosystem</Link>
          <Link href="#passport" onClick={() => setIsOpen(false)} className="block text-slate-700 dark:text-slate-300 py-2">Passport</Link>
          <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-col gap-3">
            <Link href="/onboarding" onClick={() => setIsOpen(false)} className="w-full text-center py-3 bg-black dark:bg-white text-white dark:text-[#0A192F] rounded-full font-semibold">Get the app</Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
