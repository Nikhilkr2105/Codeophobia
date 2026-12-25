'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

/**
 * Brand Avatar - displays user photo as brand icon
 */
const BrandIcon = () => (
  <img
    src="/brand-avatar.jpg"
    alt="Brand Avatar"
    className="w-10 h-10 rounded-xl object-cover shadow-lg"
  />
);

export function Navigation() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: 'Hero', href: '#hero' },
    { name: 'Problem', href: '#problem' },
    { name: 'Ecosystem', href: '#ecosystem' },
    { name: 'Roadmaps', href: '#roadmaps' },
    { name: 'Simulator', href: '#simulator' },
    { name: 'Mentor', href: '#mentor' },
    { name: 'Review', href: '#review' },
    { name: 'Passport', href: '#passport' },
    { name: 'Playground', href: '#playground' },
    { name: 'Footer', href: '#footer' },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-x-0 top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-black/5 dark:bg-slate-900/80 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 h-16 px-6 lg:px-8">
          {/* Logo/Brand - uses brand SVG matching favicon */}
          <Link href="/" className="flex shrink-0 items-center gap-3 whitespace-nowrap hover:opacity-80 transition-all">
            <BrandIcon />
            <span className="font-bold text-xl text-[#19183B] dark:text-white">
              Codeophobia
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex min-w-0 flex-1 items-center justify-center gap-1">
            {navItems.map((item, idx) => (
              <Link
                key={item.name}
                href={item.href}
                className="group relative shrink-0 whitespace-nowrap px-2 py-2 rounded-xl text-sm font-medium text-[#373677] dark:text-slate-300 hover:text-[#00A9FF] dark:hover:text-[#00A9FF] transition-all"
              >
                {item.name}
                <motion.span
                  className="absolute inset-0 rounded-xl bg-[#00A9FF]/5 dark:bg-[#00A9FF]/10 -z-10"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden xl:flex shrink-0 items-center gap-3">
            <Link
              href="/login"
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-[#19183B] dark:text-white border border-[#C0DBE7] dark:border-[#373677] hover:bg-[#F9EBE0] dark:hover:bg-slate-800 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#00A9FF] to-[#0077CC] hover:from-[#0088FF] hover:to-[#0066DD] shadow-lg hover:shadow-xl transition-all"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden shrink-0 p-2 rounded-xl text-[#19183B] dark:text-white hover:bg-[#F9EBE0] dark:hover:bg-slate-800 transition-all"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden overflow-hidden bg-white dark:bg-slate-900 border-b border-black/5 dark:border-white/10"
          >
            <div className="px-6 py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 rounded-xl text-base font-medium text-[#19183B] dark:text-white hover:bg-[#F9EBE0] dark:hover:bg-slate-800 transition-all"
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-2 flex gap-2">
                <Link
                  href="/login"
                  className="flex-1 px-4 py-2.5 rounded-xl text-center text-sm font-medium text-[#19183B] dark:text-white border border-[#C0DBE7] dark:border-[#373677] hover:bg-[#F9EBE0] dark:hover:bg-slate-800 transition-all"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="flex-1 px-4 py-2.5 rounded-xl text-center text-sm font-bold text-white bg-gradient-to-r from-[#00A9FF] to-[#0077CC] hover:from-[#0088FF] hover:to-[#0066DD] transition-all"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}