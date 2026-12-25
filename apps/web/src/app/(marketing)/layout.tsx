import type { ReactNode } from 'react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

/**
 * Marketing pages layout with consistent navigation and footer.
 * All marketing pages share this layout structure.
 */
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-col min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <Navigation />
      <div className="flex-1">
        {children}
      </div>
      <FooterSection />
    </main>
  );
}