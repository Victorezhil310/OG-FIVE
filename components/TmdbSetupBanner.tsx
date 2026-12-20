'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Key, CheckCircle, ArrowRight } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function TmdbSetupBanner() {
  const { user } = useStore();
  const [config, setConfig] = useState<{ hasKey: boolean; isConnected: boolean } | null>(null);

  useEffect(() => {
    fetch('/api/admin/config')
      .then((res) => res.json())
      .then((data) => {
        if (data.config) setConfig(data.config);
      })
      .catch(() => {});
  }, []);

  if (!config || config.isConnected || user?.role !== 'admin') {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-red-950/80 via-gray-900 to-gray-950 border border-red-500/30 p-4 rounded-2xl my-4 text-white">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center shrink-0">
            <Key className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-red-300">TMDB API Configuration Required</h4>
            <p className="text-xs text-gray-300 mt-0.5">
              Admin setup notice: Paste your TMDB API credentials in the Admin Dashboard to enable live metadata sync.
            </p>
          </div>
        </div>

        <Link
          href="/admin/tmdb"
          className="shrink-0 flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow"
        >
          Configure TMDB API <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
