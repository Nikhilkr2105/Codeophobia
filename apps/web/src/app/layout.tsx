import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Codeophobia',
  description: 'AI-Powered Developer Learning & Engineering Simulation Ecosystem',
};

/**
 * Root App Router layout scaffold.
 * TODO: Wire Inter font, theme provider (dark default per docs/design-system.md),
 * and TanStack Query / Auth providers during Phase 2.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
