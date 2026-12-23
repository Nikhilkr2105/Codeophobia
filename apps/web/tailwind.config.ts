import type { Config } from 'tailwindcss';

/**
 * Tailwind CSS v3.4 configuration scaffold for apps/web.
 * Extended with Ignitio-inspired design system tokens.
 */
const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        'navy': '#0A192F',
        'electric': '#0EA5E9',
        // Ignitio-inspired palette
        'cream': '#F9EBE0',
        'primary-text': '#19183B',
        'secondary-text': '#373677',
        'cta-primary': '#00A9FF',
        'cta-dark': '#0077CC',
        // Gradient stops
        'ice': '#F9EBE0',
        'midnight': '#19183B',
        'deep': '#0A192F',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        serif: ['var(--font-inter)', 'serif'],
      },
      borderRadius: {
        'xl': '1.5rem',
        '2xl': '2rem',
        '3xl': '3rem',
      },
      boxShadow: {
        'cream': '0 4px 6px -1px rgba(249, 234, 224, 0.15), 0 2px 4px -1px rgba(249, 234, 224, 0.1)',
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;