import type { Config } from 'tailwindcss';

/**
 * Tailwind CSS v3.4 configuration scaffold for apps/web.
 * Color tokens mirror `docs/design-system.md` and `@codeophobia/config`.
 * TODO: Extend typography/fontFamily (`Inter`) and shadcn/ui preset during Phase 2.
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
        navy: '#0A192F',
        electric: '#0EA5E9',
      },
    },
  },
  plugins: [],
};

export default config;
