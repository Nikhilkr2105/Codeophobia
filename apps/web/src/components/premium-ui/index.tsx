'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function PremiumBadge({ children, color = 'blue' }: { children: React.ReactNode, color?: string }) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    purple: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    amber: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${colors[color] || colors.blue}`}>
      {children}
    </span>
  );
}

export function GlowingCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative p-[1px] rounded-3xl overflow-hidden bg-gradient-to-br from-blue-500/20 to-transparent hover:from-blue-500/40 transition-colors">
      <div className="bg-white dark:bg-slate-900 rounded-[22px] p-8 h-full">
        {children}
      </div>
    </div>
  );
}
