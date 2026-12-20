'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { ShieldAlert, Key, Users, Settings, LayoutDashboard, ArrowLeft, Lock, CheckCircle2, Film } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useStore();

  const [pinInput, setPinInput] = useState('');
  const [pinVerified, setPinVerified] = useState(false);
  const [pinError, setPinError] = useState('');

  useEffect(() => {
    // Check if session PIN was previously verified
    try {
      const isVerified = sessionStorage.getItem('og_admin_pin_verified');
      if (isVerified === 'true') {
        setPinVerified(true);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === '20032004') {
      try {
        sessionStorage.setItem('og_admin_pin_verified', 'true');
      } catch (e) {}
      setPinVerified(true);
      setPinError('');
    } else {
      setPinError('Invalid Admin Security PIN. Access denied.');
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="py-20 text-center max-w-md mx-auto space-y-4">
        <ShieldAlert className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-2xl font-black text-white">Admin Access Restricted</h2>
        <p className="text-xs text-gray-400">
          Only authorized administrators can access this area. Please sign in with administrator credentials.
        </p>
        <button
          onClick={() => router.push('/login')}
          className="bg-red-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow"
        >
          Sign In as Admin
        </button>
      </div>
    );
  }

  // Admin PIN Protection Modal
  if (!pinVerified) {
    return (
      <div className="max-w-md mx-auto py-16 px-4 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 mx-auto flex items-center justify-center text-cyan-400">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-white">Admin Security PIN Required</h2>
          <p className="text-xs text-gray-400">
            Enter your 1-time Admin Security PIN to unlock the control dashboard for this session.
          </p>
        </div>

        <form onSubmit={handleVerifyPin} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4 shadow-2xl">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Admin Security PIN</label>
            <input
              type="password"
              required
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-950 text-white text-sm tracking-widest pl-4 pr-4 py-3 rounded-xl border border-gray-800 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          {pinError && (
            <p className="text-xs font-bold text-red-400 bg-red-950/60 p-2.5 rounded-lg border border-red-800">
              {pinError}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs py-3 rounded-xl transition-all shadow flex items-center justify-center gap-2"
          >
            <Key className="w-4 h-4" /> Unlock Admin Dashboard
          </button>
        </form>
      </div>
    );
  }

  const navs = [
    { href: '/admin', label: 'Overview', icon: LayoutDashboard },
    { href: '/admin/videos', label: 'Video Uploads & CMS', icon: Film },
    { href: '/admin/tmdb', label: 'TMDB API Credentials', icon: Key },
    { href: '/admin/users', label: 'User Management', icon: Users },
    { href: '/admin/settings', label: 'App Settings & Legal', icon: Settings },
  ];

  return (
    <div className="space-y-6">
      {/* Admin Top Header */}
      <div className="bg-gradient-to-r from-cyan-950/80 via-gray-900 to-gray-950 border border-cyan-800/50 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center font-black">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-black text-white">OG FIVE Admin Dashboard</h1>
            <p className="text-xs text-cyan-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Session PIN Authorized (com.ogfive.app)
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white bg-gray-900 border border-gray-800 px-3 py-2 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Main App
        </Link>
      </div>

      {/* Admin Sub Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-800 pb-3">
        {navs.map((nav) => {
          const isActive = pathname === nav.href;
          return (
            <Link
              key={nav.href}
              href={nav.href}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40'
                  : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'
              }`}
            >
              <nav.icon className="w-4 h-4" />
              {nav.label}
            </Link>
          );
        })}
      </div>

      <div>{children}</div>
    </div>
  );
}
