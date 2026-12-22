/**
 * Frontend runtime configuration constants.
 * TODO: Validate environment variables with Zod once `@codeophobia/validation` is configured.
 */

export const siteConfig = {
  name: 'Codeophobia',
  description: 'AI-Powered Developer Learning & Engineering Simulation Ecosystem',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1',
} as const;
