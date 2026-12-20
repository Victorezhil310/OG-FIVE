'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { Crown, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface AdBannerProps {
  placement?: 'banner' | 'sidebar' | 'inline';
}

export default function AdBanner({ placement = 'banner' }: AdBannerProps) {
  const { user, settings } = useStore();

  // Premium users get a 100% AD-FREE experience!
  if (user?.plan === 'premium') {
    return null;
  }

  // If ads are disabled globally by admin
  if (!settings.enableAds) {
    return null;
  }

  return (
    <div className="w-full my-6 p-4 rounded-2xl bg-gradient-to-r from-gray-900 via-gray-900/90 to-gray-950 border border-amber-500/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-gray-800 text-gray-400 border border-gray-700">
                ADVERTISEMENT
              </span>
              <span className="text-xs text-amber-400 font-medium flex items-center gap-1">
                <Crown className="w-3 h-3 fill-amber-400" /> Go Ad-Free
              </span>
            </div>
            <p className="text-sm font-semibold text-white mt-1">
              Upgrade to OGI Premium Pass for 100% Ad-Free Browsing
            </p>
          </div>
        </div>

        <Link
          href="/subscription"
          className="shrink-0 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-lg transition-all transform hover:scale-105"
        >
          Remove Ads ($4.99/mo)
        </Link>
      </div>
    </div>
  );
}
