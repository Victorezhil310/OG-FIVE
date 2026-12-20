'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Film, Tv, Flame, Bookmark, User } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function MobileNav() {
  const pathname = usePathname();
  const { watchlist } = useStore();

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/movies', label: 'Movies', icon: Film },
    { href: '/tv', label: 'TV', icon: Tv },
    { href: '/trending', label: 'Trending', icon: Flame },
    { href: '/watchlist', label: 'Watchlist', icon: Bookmark, badge: watchlist.length },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-lg border-t border-gray-800 px-2 py-1.5 flex justify-around items-center">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 relative py-1 px-3 rounded-lg transition-colors ${
              isActive ? 'text-red-500 font-semibold' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <item.icon className={`w-5 h-5 ${isActive ? 'text-red-500' : 'text-gray-400'}`} />
            <span className="text-[10px] tracking-tight">{item.label}</span>
            {Boolean(item.badge && item.badge > 0) && (
              <span className="absolute top-0 right-2 bg-red-600 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
