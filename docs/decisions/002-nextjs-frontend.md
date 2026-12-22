# ADR-002: Next.js Frontend Selection

## Status
Accepted

## Context
The frontend framework selection impacts developer experience, performance, SEO, and long-term maintainability. The platform needs a modern, component-based architecture with server-side rendering capabilities for content-heavy pages like academies and courses.

## Decision
Use **Next.js 14+ with App Router** as the frontend framework, paired with **React 18+**, **TypeScript**, and **Tailwind CSS**.

### Rationale
- **App Router**: Server Components reduce client-side JavaScript bundle size and improve initial page load performance
- **TypeScript**: Type safety across the entire frontend codebase, reducing runtime errors
- **Tailwind CSS**: Utility-first styling with consistent design system integration
- **Server-side rendering**: Critical for SEO and content-heavy educational pages
- **API Routes**: Can serve as lightweight backend endpoints if needed during development
- **Vercel integration**: Seamless deployment with preview environments for pull requests

## Alternatives Considered

### Option A: React + Vite
- **Pros**: Simpler setup, faster dev server, more control over configuration
- **Cons**: No built-in SSR, manual routing setup, separate deployment configuration
- **Verdict**: Rejected - SSR is important for educational content discovery

### Option B: Next.js with Pages Router (Chosen alternative rejected)
- **Pros**: Familiar routing model, widely used
- **Cons**: App Router is the future direction, Server Components offer better performance
- **Verdict**: App Router chosen over Pages Router

### Option C: Remix
- **Pros**: Excellent SSR capabilities, nested routing
- **Cons**: Smaller ecosystem, less community resources, Vercel dependency
- **Verdict**: Rejected - Next.js has larger ecosystem and better tooling

## Consequences

### Positive
- Fast initial page loads with SSR
- Type-safe development with TypeScript
- Consistent styling with Tailwind CSS
- Easy deployment on Vercel with preview deployments
- Large ecosystem of components and libraries

### Negative
- Vercel dependency for optimal deployment experience
- Learning curve for App Router and Server Components
- Bundle size considerations with Monaco Editor integration

### Mitigation Strategies
- Code-split heavy components (Monaco Editor) to avoid bloating initial bundle
- Use dynamic imports for editor and heavy visualizations
- Monitor Core Web Vitals regularly

## Related Decisions
- ADR-001: Modular Monolith architecture
- ADR-005: Monaco Editor integration

## Open Questions
- Whether to use Next.js middleware for authentication or rely on API-level auth
- Whether to adopt Server Actions for form submissions

---

*Documented: 2026-12-22*

## Amendment (Pre-Flight Audit, 2026-12-22)
- Minimum Next.js version updated from **14+** to **15+** (keeping **React 18.3+** compatibility) to support native `next.config.ts` and async route params (`Promise<{ courseId: string }>`) in `apps/web/`.
- The core architectural decision (Next.js App Router + TypeScript + Tailwind CSS) remains unchanged.