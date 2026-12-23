'use client';

import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

// Brand icon components (inline SVGs)
const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.807 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.204-6.086 8.204-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.954 4.569c-.885.389-1.83.656-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.951.555-2.005.959-3.127 1.184-.897-.959-2.178-1.559-3.594-1.559-2.717 0-4.923 2.205-4.923 4.923 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.71.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.604 3.417-1.68 1.319-3.809 2.105-6.102 2.105-.39 0-.779-.023-1.17-.067 2.189 1.394 4.768 2.209 7.557 2.209 9.054 0 14-7.503 14-14v-.617c.961-.689 1.8-1.56 2.46-2.548l-.047-.02z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.98 3.5c0 1.38 1.14 2.5 2.56 2.5 1.38 0 2.5-1.12 2.5-2.5 0-1.38-1.12-2.5-2.5-2.5S4.98 2.12 4.98 3.5zM5 20v-6h-3v6h3zm6.59-7.43c-1.13 0-2.07-.92-2.07-2.06 0-1.14.9-2.05 2.08-2.06 1.14 0 2.07.92 2.07 2.06 0 1.13-.93 2.04-2.07 2.04zm7.43 7.43H14v-4.01c0-1.02-.02-2.33-1.44-2.33-1.46 0-1.68 1.14-1.68 2.26v4.08H5v-6h2.83v.84c.32-.48 1.04-1.16 2.13-1.16 1.44 0 2.83 1.08 2.83 3.4v4.75H19v-6.38v-1.13c-1.32-.24-2.58-.95-3.18-2.09 0-.01 0-.01 0-.01H7.5v6.38h2.91V12c.01-.01.01-.01.01-.01z" />
  </svg>
);

const NewsletterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 16H4V4l16 14z" />
    <path d="M7 9v6h2V9H7zm4 0v6h2V9h-2zm4 0v6h2V9h-2z" />
  </svg>
);

export function FooterSection() {
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Roadmap', 'Simulator Missions', 'API Status'],
    Learn: ['Academies', 'Blog', 'Tutorials', 'Community', 'Success Stories'],
    Company: ['About', 'Careers', 'Contact', 'Press', 'Partners'],
    Legal: ['Terms of Service', 'Privacy Policy', 'Code of Conduct', 'Security', 'License'],
  };

  const socialLinks = [
    { icon: GitHubIcon, href: 'https://github.com/nikhil/Codeophobia', label: 'GitHub' },
    { icon: TwitterIcon, href: '#', label: 'Twitter' },
    { icon: LinkedInIcon, href: '#', label: 'LinkedIn' },
    { icon: NewsletterIcon, href: '#', label: 'Newsletter' },
  ];

  return (
    <footer id="footer" className="bg-[#19183B] text-white">
      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 px-6">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#00A9FF] to-[#0077CC] text-white font-bold text-lg shadow-lg">
                C
              </div>
              <span className="font-bold text-2xl">Codeophobia</span>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-xs">
              Transform how developers learn. From tutorial hell to engineering mastery through AI-powered mentorship and real-world practice.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#00A9FF] transition-all flex items-center justify-center"
                    aria-label={link.label}
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="space-y-4"
            >
              <h4 className="text-lg font-bold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-slate-300 hover:text-white transition-all text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 py-6 px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-sm">
            <p className="text-slate-500">
              &copy; {new Date().getFullYear()} Codeophobia. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-400" />
                Security-first platform
              </span>
              <span className="hidden md:inline-block text-slate-500">•</span>
              <a
                href="https://github.com/nikhil/Codeophobia"
                className="text-slate-400 hover:text-white transition-all"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}