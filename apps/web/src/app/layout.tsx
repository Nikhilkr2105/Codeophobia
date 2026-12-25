import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Codeophobia',
  description: 'AI-Powered Developer Learning & Engineering Simulation Ecosystem',
  icons: {
    icon: [
      {
        url: '/brand-avatar.jpg',
        type: 'image/jpeg',
      },
    ],
  },
};

/**
 * Root App Router layout scaffold.
 * Wired with DM Sans font and dark mode support.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased transition-colors">
        {children}
      </body>
    </html>
  );
}
