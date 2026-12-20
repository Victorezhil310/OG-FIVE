'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { Film, Tv, Flame, Star, Search, Bookmark, ShieldAlert, Crown, User as UserIcon, Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, watchlist } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { href: '/', label: 'Home', icon: Film },
    { href: '/movies', label: 'Movies', icon: Film },
    { href: '/tv', label: 'TV Series', icon: Tv },
    { href: '/trending', label: 'Trending', icon: Flame },
    { href: '/popular', label: 'Popular', icon: Sparkles },
    { href: '/top-rated', label: 'Top Rated', icon: Star },
  ];

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-rose-500 to-amber-500 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-red-900/30 group-hover:scale-105 transition-transform">
            OG
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-wider text-white flex items-center gap-1">
              OG FIVE<span className="text-red-500 text-xs font-semibold px-1.5 py-0.5 rounded bg-red-500/10 border border-red-500/20">PRO</span>
            </span>
            <span className="text-[10px] text-gray-400 tracking-tight hidden sm:inline">DISCOVERY PLATFORM</span>
          </div>
        </Link>

        {/* Desktop Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md relative">
          <input
            type="text"
            placeholder="Search movies, TV shows, actors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-900/80 text-white placeholder-gray-400 text-sm pl-10 pr-4 py-2 rounded-full border border-gray-800 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition-all"
          />
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-gray-400" />
        </form>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white bg-red-600/15 border border-red-500/30'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <link.icon className="w-4 h-4 text-red-500" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {/* Watchlist */}
          <Link
            href="/watchlist"
            className="relative p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
            title="My Watchlist"
          >
            <Bookmark className="w-5 h-5 text-amber-400" />
            {watchlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {watchlist.length}
              </span>
            )}
          </Link>

          {/* Subscription Upgrade Badge */}
          {user?.plan !== 'premium' ? (
            <Link
              href="/subscription"
              className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-semibold text-xs px-3 py-1.5 rounded-full shadow-md transition-all hover:scale-105"
            >
              <Crown className="w-3.5 h-3.5 fill-black" />
              Go Ad-Free
            </Link>
          ) : (
            <span className="hidden sm:flex items-center gap-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold text-xs px-2.5 py-1 rounded-full">
              <Crown className="w-3 h-3 fill-amber-400" />
              PREMIUM
            </span>
          )}

          {/* Admin link if role is admin */}
          {user?.role === 'admin' && (
            <Link
              href="/admin"
              className="p-2 rounded-lg text-cyan-400 hover:bg-cyan-500/10 transition-colors"
              title="Admin Panel"
            >
              <ShieldAlert className="w-5 h-5" />
            </Link>
          )}

          {/* User Profile / Auth */}
          {user ? (
            <Link
              href="/profile"
              className="flex items-center gap-2 p-1.5 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors border border-gray-700"
            >
              <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-bold">
                {user.name[0]?.toUpperCase() || 'U'}
              </div>
            </Link>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-medium text-xs px-3.5 py-1.5 rounded-full transition-all"
            >
              <UserIcon className="w-3.5 h-3.5" />
              Sign In
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-gray-950/95 border-b border-gray-800 px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search movies, TV shows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 text-white text-sm pl-10 pr-4 py-2 rounded-lg border border-gray-800"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-gray-900"
              >
                <link.icon className="w-4 h-4 text-red-500" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
