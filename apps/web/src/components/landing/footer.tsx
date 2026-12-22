'use client';

import React from 'react';
import { Mail, ArrowRight, Heart, ExternalLink, User } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function Footer() {
  const footerLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Developer Passport", href: "#passport" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "License", href: "/license" },
  ];

  const socialLinks = [
    { icon: ExternalLink, href: "https://github.com/codeophobia", label: "GitHub" },
    { icon: ExternalLink, href: "https://twitter.com/codeophobia", label: "Twitter" },
    { icon: User, href: "https://linkedin.com/company/codeophobia", label: "LinkedIn" },
    { icon: Mail, href: "mailto:hello@codeophobia.com", label: "Email" },
  ];

  return (
    <footer className="bg-[#0A192F] text-slate-300 dark:text-slate-300 py-16 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-6">
          <Link href="/" className="inline-block">
            <h1 className="text-2xl font-bold text-white">
              Codeophobia
            </h1>
          </Link>
          <p className="text-slate-400 text-sm max-w-xs">
            An AI-Powered Developer Learning & Engineering Simulation Ecosystem. Build real skills, earn verifiable credentials, and ship with confidence.
          </p>
          <div className="flex gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                  aria-label={link.label}
                >
                  <Icon className="w-5 h-5" />
                </Link>
              );
            })}
          </div>
        </motion.div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Product</h3>
          <ul className="space-y-2">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-slate-400 hover:text-white transition-all text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Resources</h3>
          <ul className="space-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-slate-400 hover:text-white transition-all text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Stay Updated</h3>
          <p className="text-slate-400 text-sm">Get the latest updates and new features.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 placeholder-slate-400 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold hover:from-sky-600 hover:to-blue-700 transition-all flex items-center gap-2"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
        <p className="flex items-center gap-1">
          Made with <Heart className="w-4 h-4 text-red-500" /> by the Codeophobia team
        </p>
        <p>
          © {new Date().getFullYear()} Codeophobia. All rights reserved.
        </p>
      </div>
    </footer>
  );
}