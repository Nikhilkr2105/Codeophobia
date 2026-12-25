'use client';

/**
 * Pricing page route (/pricing).
 * Premium pricing tiers and plan comparison per CODEOPHOBIA PREMIUM SAAS WEBSITE REDESIGN brief.
 */
import { motion } from 'framer-motion';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

function PricingTier({
  name,
  price,
  features,
  isPopular = false,
  ctaText = 'Start Trial',
  ctaUrl = '#',
}: {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  ctaText?: string;
  ctaUrl?: string;
}) {
  return (
    <motion.div
      key={name}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`bg-white dark:bg-slate-900 rounded-3xl p-8 border ${isPopular ? 'border-[#00A9FF] shadow-2xl shadow-[#00A9FF]/10' : 'border-black/5 shadow-sm'}`}
    >
      <div className={`flex flex-col items-center pt-6 ${isPopular ? 'text-[#00A9FF]' : 'text-slate-600 dark:text-slate-300'}`}>
        <span className={`text-xs font-semibold uppercase tracking-wider ${isPopular ? 'bg-[#00A9FF]/10' : 'bg-slate-100'}`}>{isPopular ? 'MOST POPULAR' : ''}</span>
        <h3 className="text-2xl md:text-3xl font-extrabold mt-2 font-sans">{name}</h3>
        <p className="text-3xl md:text-5xl font-bold mt-1 font-serif">{price}</p>
      </div>
      <ul className="flex flex-col space-y-4 pt-8 pr-6 pl-6">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center shrink-0 opacity-70">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-white"><path d="M9 18C9 13.73 13.73 9 18 9c.56 0 1.06.06 1.5.17l3 3c.27.26.27.68 0 .94l-3 3c-.44.44-1.03.44-1.47 0L9 21c-.44-.44-.44-1.03 0-1.47z"/></svg>
            </div>
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 pt-8 border-t border-black/5">
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full py-3 rounded-2xl font-semibold transition-all ${isPopular ? 'bg-gradient-to-r from-[#00A9FF] to-[#0077CC] text-white hover:from-[#00CFFF] hover:to-[#00A9FF]' : 'bg-slate-100 dark:bg-slate-800 text-[#00A9FF] hover:bg-slate-200 dark:hover:bg-slate-700'}`}
        >
          {ctaText}
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function PricingPage() {
  const freeTier = {
    name: 'Free Trial',
    price: '$0/mo',
    features: [
      '5 coding challenges per month',
      'Basic simulator access',
      'Community forum access',
      'Email support',
    ],
    isPopular: false,
  };

  const proTier = {
    name: 'Pro',
    price: '$49/mo',
    features: [
      'Unlimited coding challenges',
      'Full simulator access',
      'AI mentor feedback',
      'Priority support',
      'Code review sessions',
      'Progress tracking',
    ],
    isPopular: true,
  };

  const enterpriseTier = {
    name: 'Enterprise',
    price: 'Custom',
    features: [
      'Unlimited team access',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantee',
      'Advanced analytics',
      'On-premise options',
    ],
    isPopular: false,
  };

  return (
    <main className="flex flex-col min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <Navigation />
      <section id="pricing" className="py-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-sans">
              Choose Your Engineering Path
            </h2>
            <p className="text-lg text-[#373677] dark:text-slate-300 leading-relaxed max-w-2xl">
              Premium tiers designed to accelerate your journey from tutorial consumer to independent engineer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PricingTier {...freeTier} />
            <PricingTier {...proTier} />
            <PricingTier {...enterpriseTier} />
          </div>

          <div className="text-center mt-16">
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              href="#contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-[#00A9FF] to-[#0077CC] text-white font-semibold shadow-lg hover:from-[#00CFFF] hover:to-[#00A9FF] transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5"><path d="M12 5v14M5 12h14"/></svg>
              Start Free Trial
            </motion.a>
          </div>
        </div>
      </section>
      <FooterSection />
    </main>
  );
}