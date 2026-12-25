'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function PremiumBadge({ children, color = 'electric' }: { children: React.ReactNode, color?: string }) {
  const colors: Record<string, string> = {
    electric: 'bg-[#00A9FF]/10 text-[#00A9FF] border-[#00A9FF]/20',
    ice: 'bg-[#ICE]/10 text-[#ICE] border-[#ICE]/20',
    midnight: 'bg-[#MIDNIGHT]/10 text-[#MIDNIGHT] border-[#MIDNIGHT]/20',
    deep: 'bg-[#DEEP]/10 text-[#DEEP] border-[#DEEP]/20',
    navy: 'bg-[#NAVY]/10 text-[#NAVY] border-[#NAVY]/20',
    cream: 'bg-[#CREAM]/10 text-[#CREAM] border-[#CREAM]/20',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${colors[color] || colors.electric}`}>
      {children}
    </span>
  );
}

export function GlowingCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative p-[1px] rounded-3xl overflow-hidden bg-gradient-to-br from-[#00A9FF]/20 to-transparent hover:from-[#00A9FF]/40 transition-colors">
      <div className="bg-white dark:bg-slate-900 rounded-[22px] p-8 h-full">
        {children}
      </div>
    </div>
  );
}
