'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  BookOpen,
  Compass,
  Target,
  BarChart3,
  Shield,
  Settings,
  History,
  Menu,
  X,
  LogOut,
  Check,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: Home },
  { name: 'Roadmaps', href: '/dashboard/roadmaps', icon: BookOpen },
  { name: 'Learn', href: '/dashboard/learn', icon: Compass },
  { name: 'Challenges', href: '/dashboard/challenges', icon: Target },
  { name: 'AI Mentor', href: '/dashboard/mentor', icon: Shield },
  { name: 'Simulator', href: '/dashboard/simulator', icon: BarChart3 },
  { name: 'Reviews', href: '/dashboard/reviews', icon: History },
  { name: 'Passport', href: '/dashboard/passport', icon: Check },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function DashboardSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleSignOut = async () => {
    try {
      // 1. Sign out from Supabase
      await supabase.auth.signOut();

      // 2. Clear local storage
      localStorage.removeItem('codeophobia_auth');
      localStorage.removeItem('codeophobia_user');

      // 3. Clear session storage if any
      sessionStorage.clear();

      // 4. Redirect to home page
      window.location.href = '/';
    } catch (error) {
      console.error('Error during sign out:', error);
      // Fallback redirect
      window.location.href = '/';
    }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-card border border-border hover:bg-accent transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6 text-foreground" />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "hidden lg:flex flex-col w-64 bg-card border-r border-border",
        "transition-transform duration-300"
      )}>
        {/* Logo/Brand */}
        <div className="p-6 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-electric flex items-center justify-center">
              <span className="text-xl font-bold text-white">C</span>
            </div>
            <div>
              <span className="text-xl font-bold text-foreground">Codeophobia</span>
              <div className="text-xs text-secondary hidden md:block">Student Dashboard</div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "bg-electric/10 text-electric border border-electric/20"
                    : "text-foreground hover:bg-accent hover:text-electric"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Quick Actions */}
        <div className="p-4 border-t border-border">
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 flex lg:hidden",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex-1 flex flex-col bg-card border-r border-border">
          {/* Close Button */}
          <div className="flex justify-between items-center p-4 border-b border-border">
            <span className="font-bold text-foreground">Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl hover:bg-accent transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* Logo/Brand */}
          <div className="p-6 border-b border-border">
            <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-electric flex items-center justify-center">
                <span className="text-xl font-bold text-white">C</span>
              </div>
              <div>
                <span className="text-xl font-bold text-foreground">Codeophobia</span>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                    isActive
                      ? "bg-electric/10 text-electric border border-electric/20"
                      : "text-foreground hover:bg-accent hover:text-electric"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Sign Out */}
          <div className="p-4 border-t border-border">
            <button
              onClick={() => {
                setMobileOpen(false);
                setTimeout(handleSignOut, 200);
              }}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-900/20 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </>
  );
}