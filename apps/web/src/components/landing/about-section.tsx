'use client';

import { motion } from 'framer-motion';
import { Award, Building, Users, Palette, Code2, Zap, Lightbulb } from 'lucide-react';

export function AboutSection() {
  const brandStory = [
    {
      title: "Engineering-First Philosophy",
      desc: "Codeophobia was built on the principle of 'Stop consuming. Start engineering.' We believe the best way to learn is by doing, not by watching endless tutorials.",
      icon: Zap,
      color: "text-[#00A9FF]",
    },
    {
      title: "Founder's Vision",
      desc: "Created by engineers for engineers, Codeophobia bridges the gap between tutorial knowledge and real-world engineering capability. No more tutorial hell - just practical, hands-on skill building.",
      icon: Lightbulb,
      color: "text-[#0077CC]",
    },
    {
      title: "Community-Driven Learning",
      desc: "Join a community of developers who prioritize independent engineering over passive consumption. Share projects, get feedback, and grow together.",
      icon: Users,
      color: "text-[#373677]",
    },
  ];

  const milestones = [
    {
      year: "2024",
      title: "Beta Launch",
      desc: "Codeophobia launches with the engineering simulator and premium design system.",
    },
    {
      year: "2025",
      title: "Premium Redesign",
      desc: "Full premium SaaS experience with 14-section marketing site and advanced features.",
    },
    {
      year: "2026",
      title: "World-Class Platform",
      desc: "Transforming developer education through independent engineering capability.",
    },
  ];

  return (
    <section id="about" className="py-32 px-6 bg-white text-[#19183B] dark:bg-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-sans">
              Stop consuming. Start engineering.
            </h2>
            <p className="text-lg text-[#373677] dark:text-slate-300 leading-relaxed max-w-2xl">
              Codeophobia is a premium SaaS platform designed to transform passive tutorial consumers into independent engineering practitioners. We provide hands-on simulations, real-world coding challenges, and an engineering mentor that guides you toward building production-ready skills.
            </p>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#00A9FF] to-[#0077CC] rounded-2xl text-white font-bold shadow-lg hover:from-[#00CFFF] hover:to-[#00A9FF] transition-all"
            >
              <Award className="w-5 h-5" />
              <span>Start Your Engineering Journey</span>
            </motion.div>
          </div>

          <div className="space-y-8">
            {brandStory.map((story, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-black/5 dark:border-white/5"
              >
                <div className="flex items-center gap-4 mb-4">
                  {(() => {
                    const StoryIcon = story.icon;
                    return <StoryIcon className={`w-6 h-6 ${story.color}`} />;
                  })()}
                  <h3 className="text-xl font-bold font-sans">{story.title}</h3>
                </div>
                <p className="text-[#373677] dark:text-slate-300 text-sm leading-relaxed">{story.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mb-24">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 font-sans">Engineering Milestones</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-3xl border border-black/10 bg-slate-50 dark:bg-slate-900/50 hover:border-[#00A9FF] transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00A9FF] to-[#0077CC] flex items-center justify-center mb-4">
                  <Code2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold font-sans mb-2">{milestone.title}</h3>
                <p className="text-[#373677] dark:text-slate-300 text-sm">{milestone.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 font-sans font-serif">Trusted by Forward-Thinking Teams</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
            <div className="bg-[#F9EBE0] rounded-xl p-4 border border-[#C0DBE7]">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mx-auto">
                <Award className="w-5 h-5 text-[#00A9FF]" />
              </div>
              <p className="text-sm text-[#373677]">200+ Teams</p>
            </div>
            <div className="bg-[#F9EBE0] rounded-xl p-4 border border-[#C0DBE7]">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mx-auto">
                <Building className="w-5 h-5 text-[#00A9FF]" />
              </div>
              <p className="text-sm text-[#373677]">50+ Countries</p>
            </div>
            <div className="bg-[#F9EBE0] rounded-xl p-4 border border-[#C0DBE7]">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mx-auto">
                <Users className="w-5 h-5 text-[#00A9FF]" />
              </div>
              <p className="text-sm text-[#373677]">1000+ Mentors</p>
            </div>
            <div className="bg-[#F9EBE0] rounded-xl p-4 border border-[#C0DBE7]">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mx-auto">
                <Palette className="w-5 h-5 text-[#00A9FF]" />
              </div>
              <p className="text-sm text-[#373677]">99% Satisfaction</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}