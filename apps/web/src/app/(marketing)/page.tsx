/**
 * Marketing landing page route (/).
 * Built for Phase 2: Landing Page & Frontend Core
 */
import { Navbar } from '@/components/landing/navbar';
import { OrbitHero } from '@/components/landing/orbit-hero';
import { ProblemSolutionSection } from '@/components/landing/problem-solution';
import { EcosystemSection } from '@/components/landing/ecosystem-section';
import { FeaturesDeepDive } from '@/components/landing/features-deep-dive';
import { DeveloperPassportSection } from '@/components/landing/developer-passport';
import { Footer } from '@/components/landing/footer';

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <OrbitHero />
      <ProblemSolutionSection />
      <EcosystemSection />
      <FeaturesDeepDive />
      <DeveloperPassportSection />
      <Footer />
    </main>
  );
}
