/**
 * About page route (/about).
 * Premium marketing about page per CODEOPHOBIA PREMIUM SAAS WEBSITE REDESIGN brief.
 */
import { motion } from 'framer-motion';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';
import { AboutSection } from '@/components/landing/about-section';

export default function AboutPage() {
  return (
    <main className="flex flex-col min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <Navigation />
      <AboutSection />
      <FooterSection />
    </main>
  );
}