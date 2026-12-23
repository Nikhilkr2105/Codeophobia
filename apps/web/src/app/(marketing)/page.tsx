/**
 * Marketing landing page route (/).
 * Built for Phase 2: Landing Page & Frontend Core
 *
 * Complete 12-section landing page featuring:
 * 1. Navigation (floating, blurred)
 * 2. Hero Section (oversized typography, dual CTAs, tech tiles)
 * 3. Problem Section (Tutorial Hell visualization)
 * 4. Ecosystem Section (7 core pillars)
 * 5. Smart Learning Player
 * 6. Adaptive Roadmaps
 * 7. Engineering Simulator
 * 8. Socratic AI Mentor
 * 9. AI Code Review
 * 10. Developer Passport
 * 11. Final CTA Section
 * 12. Footer
 */
import { Navigation } from '@/components/landing/navigation';
import { HeroSection } from '@/components/landing/hero-section';
import { ProblemSection } from '@/components/landing/problem-section';
import { EcosystemSection } from '@/components/landing/ecosystem-section';
import { AdaptiveRoadmapsSection } from '@/components/landing/adaptive-roadmaps';
import { SmartLearningPlayerSection } from '@/components/landing/smart-learning-player';
import { EngineeringSimulatorSection } from '@/components/landing/engineering-simulator';
import { SocraticAiMentorSection } from '@/components/landing/socratic-ai-mentor';
import { AiCodeReviewSection } from '@/components/landing/ai-code-review';
import { DeveloperPassportSection } from '@/components/landing/developer-passport-section';
import { FinalCtaSection } from '@/components/landing/final-cta-section';
import { FooterSection } from '@/components/landing/footer-section';

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <EcosystemSection />
      <SmartLearningPlayerSection />
      <AdaptiveRoadmapsSection />
      <EngineeringSimulatorSection />
      <SocraticAiMentorSection />
      <AiCodeReviewSection />
      <DeveloperPassportSection />
      <FinalCtaSection />
      <FooterSection />
    </main>
  );
}