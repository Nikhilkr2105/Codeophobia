import type { ReactNode } from 'react';

/**
 * Authenticated dashboard shell layout scaffold.
 * TODO: Compose navigation sidebar, top header, and auth guard once Phase 2 begins.
 */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}
