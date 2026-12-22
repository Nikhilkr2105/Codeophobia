import { NextResponse } from 'next/server';

/**
 * Liveness health check endpoint for apps/web.
 * TODO: Extend with backend readiness probe if required by deployment checks.
 */
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'web',
  });
}
