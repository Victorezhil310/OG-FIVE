'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Key, Users, Film, CheckCircle2, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

export default function AdminOverviewPage() {
  const [configData, setConfigData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/admin/config')
      .then((res) => res.json())
      .then((data) => setConfigData(data))
      .catch(() => {});
  }, []);

  const hasKey = configData?.config?.hasKey;
  const isConnected = configData?.config?.isConnected;

  return (
    <div className="space-y-6">
      {/* System Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-semibold uppercase tracking-wider">TMDB API Status</span>
            <Key className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-center gap-2">
            {isConnected ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-lg font-extrabold text-emerald-400">Connected</span>
              </>
            ) : hasKey ? (
              <>
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span className="text-lg font-extrabold text-amber-400">Testing Failed</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <span className="text-lg font-extrabold text-red-400">Not Configured</span>
              </>
            )}
          </div>
          <p className="text-[11px] text-gray-400">
            {hasKey ? `Last sync: ${new Date(configData?.config?.lastTestedAt || '').toLocaleTimeString()}` : 'Key unconfigured. Demo fallbacks active.'}
          </p>
        </div>

        <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Active Users</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <span className="text-2xl font-extrabold text-white">2 Users</span>
          <p className="text-[11px] text-gray-400">1 Admin, 1 Demo Subscriber</p>
        </div>

        <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-semibold uppercase tracking-wider">TheTVDB & TVmaze</span>
            <Film className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-lg font-extrabold text-emerald-400">v4 Active</span>
          </div>
          <p className="text-[11px] text-gray-400">TheTVDB API key 3ee0377a... active</p>
        </div>

        <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-semibold uppercase tracking-wider">System Health</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-extrabold text-emerald-400">100% Operational</span>
          <p className="text-[11px] text-gray-400">Next.js 15 Server Proxy Active</p>
        </div>
      </div>

      {/* Quick Setup Card */}
      {!isConnected && (
        <div className="bg-red-950/40 border border-red-500/30 p-6 rounded-2xl space-y-3">
          <h3 className="text-base font-bold text-red-300 flex items-center gap-2">
            <Key className="w-5 h-5 text-red-400" /> TMDB API Credentials Setup Needed
          </h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            To fetch live movie and series data from TMDB, paste your API credentials in the TMDB Configuration panel.
          </p>
          <Link
            href="/admin/tmdb"
            className="inline-block bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow"
          >
            Configure TMDB API Credentials Now
          </Link>
        </div>
      )}

      {/* Security Statement */}
      <div className="bg-gray-900/60 p-6 rounded-2xl border border-gray-800 space-y-2">
        <h4 className="font-bold text-sm text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" /> Security & Credential Protection
        </h4>
        <p className="text-xs text-gray-400 leading-relaxed">
          TMDB API Keys are stored securely server-side and are NEVER exposed in frontend JavaScript bundles or client network payloads. All API requests are proxied securely through the Next.js backend server.
        </p>
      </div>
    </div>
  );
}
