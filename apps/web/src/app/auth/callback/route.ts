import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { type CookieOptions, createServerClient } from '@supabase/ssr';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  // if "next" is in param, use it as redirect URL
  // Default to /dashboard, but can be overridden for onboarding flow
  const next = searchParams.get('next') ?? '/dashboard';

  if (code) {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value;
          },
          set(name: string, value: string, options: CookieOptions) {
            cookieStore.set({ name, value, ...options });
          },
          remove(name: string, options: CookieOptions) {
            cookieStore.set({ name, value: '', ...options });
          },
        },
      }
    );

    try {
      const { data: { session }, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error || !session) {
        console.error('Code exchange error:', error);
        // return the user to the login page with an error
        return NextResponse.redirect(`${origin}/login?error=true`);
      }

      // Successfully authenticated - redirect to the target page
      // The client-side AuthGuard will handle onboarding redirect
      return NextResponse.redirect(`${origin}${next}`);
    } catch (error) {
      console.error('Unexpected error during code exchange:', error);
      return NextResponse.redirect(`${origin}/login?error=true`);
    }
  }

  // Check if there's an error in the URL (from failed auth attempt)
  if (searchParams.get('error') === 'true') {
    return NextResponse.redirect(`${origin}/login?error=true`);
  }

  // No code - redirect to login
  return NextResponse.redirect(`${origin}/login`);
}
