'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Bell, Search, Settings, User, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  const authData = localStorage.getItem('codeophobia_auth');
  if (authData) {
    try {
      const parsed = JSON.parse(authData);
      return parsed.access_token;
    } catch {
      return null;
    }
  }
  return null;
};

export function DashboardHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const token = getAuthToken();
  let displayName = 'Learner';
  let avatar = null;

  // Parse user from localstorage
  if (typeof window !== 'undefined') {
    try {
      const authData = localStorage.getItem('codeophobia_auth');
      if (authData) {
        const parsed = JSON.parse(authData);
        if (parsed.user?.name) {
          displayName = parsed.user.name.split(' ')[0];
        }
        if (parsed.user?.avatar_url) {
          avatar = parsed.user.avatar_url;
        }
      }
    } catch {}
  }

  return (
    <header className="flex h-16 items-center justify-between px-4 lg:px-8 border-b border-border bg-card shrink-0">
      {/* Left Side - Mobile Menu & Page Title */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <button
          onClick={() => {
            // Trigger sidebar open
            const event = new CustomEvent('open-mobile-sidebar');
            window.dispatchEvent(event);
          }}
          className="lg:hidden p-2 rounded-xl hover:bg-accent transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5 text-foreground" />
        </button>

        <div>
          <h1 className="text-lg font-semibold text-foreground">
            Welcome back, {displayName}
          </h1>
          <p className="text-sm text-secondary hidden md:block">
            Your development journey continues
          </p>
        </div>
      </div>

      {/* Right Side - Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className={cn(
          "relative transition-all duration-300",
          searchOpen ? "w-64" : "w-12"
        )}>
          {searchOpen ? (
            <input
              type="search"
              placeholder="Search courses, topics, or challenges..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-accent text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-electric"
              autoFocus
              onBlur={() => setSearchOpen(false)}
            />
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="w-12 h-12 rounded-xl hover:bg-accent flex items-center justify-center transition-colors"
              aria-label="Open search"
            >
              <Search className="w-5 h-5 text-secondary" />
            </button>
          )}
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary pointer-events-none" />
        </div>

        {/* Notifications */}
        <button className="w-10 h-10 rounded-xl hover:bg-accent flex items-center justify-center transition-colors relative">
          <Bell className="w-5 h-5 text-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-electric" />
        </button>

        {/* Profile Avatar */}
        <Link href="/dashboard/settings" className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center hover:bg-electric/10 transition-colors">
          {avatar ? (
            <Image src={avatar} alt={displayName} width={36} height={36} className="rounded-xl" />
          ) : (
            <User className="w-5 h-5 text-foreground" />
          )}
        </Link>
      </div>
    </header>
  );
}