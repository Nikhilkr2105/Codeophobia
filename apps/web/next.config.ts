import type { NextConfig } from 'next';

/**
 * Next.js configuration for Codeophobia web application.
 * NOTE: `next.config.ts` requires Next.js 15+ (see ARCHITECTURE_RECONCILIATION.md INC-08).
 * TODO: Add image domains, security headers, and transpilePackages as shared packages grow.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    '@codeophobia/shared-types',
    '@codeophobia/ui',
    '@codeophobia/config',
    '@codeophobia/validation',
  ],
};

export default nextConfig;
