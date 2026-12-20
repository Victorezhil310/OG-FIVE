'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { User as UserIcon, Crown, ShieldAlert, LogOut, Trash2, CheckCircle } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout, updateSubscription, deleteAccount } = useStore();
  const [message, setMessage] = useState('');

  if (!user) {
    return (
      <div className="py-20 text-center max-w-md mx-auto space-y-4">
        <UserIcon className="w-12 h-12 text-gray-600 mx-auto" />
        <h2 className="text-xl font-bold text-white">Sign In Required</h2>
        <p className="text-xs text-gray-400">Please sign in to access your profile and subscription settings.</p>
        <Link href="/login" className="inline-block bg-red-600 text-white text-xs px-5 py-2.5 rounded-xl font-bold">
          Go to Sign In
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete your account and data? This action is permanent.')) {
      deleteAccount();
      router.push('/');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6">
      <div className="border-b border-gray-800 pb-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center font-black text-2xl shadow-lg">
            {user.name[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
              {user.name}
              {user.plan === 'premium' && (
                <span className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/40 font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Crown className="w-3 h-3 fill-amber-400" /> PREMIUM
                </span>
              )}
            </h1>
            <p className="text-xs text-gray-400">{user.email}</p>
          </div>
        </div>

        <button
          onClick={() => {
            logout();
            router.push('/');
          }}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 bg-gray-900 border border-gray-800 px-3 py-2 rounded-xl transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" /> Sign Out
        </button>
      </div>

      {message && (
        <div className="bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 p-3 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" /> {message}
        </div>
      )}

      {/* Subscription Card */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-950 p-6 rounded-2xl border border-gray-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400" /> Current Plan: <span className="uppercase text-amber-400">{user.plan}</span>
          </h3>
          <Link
            href="/subscription"
            className="text-xs font-bold text-red-400 hover:underline"
          >
            Manage Plans
          </Link>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed">
          {user.plan === 'premium'
            ? 'You are enjoying 100% ad-free cinematic discovery with priority metadata access.'
            : 'You are on the standard free plan. Upgrade to Premium Pass for an ad-free experience.'}
        </p>

        <div className="pt-2 flex gap-3">
          {user.plan === 'free' ? (
            <button
              onClick={() => {
                updateSubscription('premium');
                setMessage('Upgraded to OGI Premium Pass! Ads removed.');
              }}
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-xs px-5 py-2.5 rounded-xl shadow transition-all hover:scale-105"
            >
              Activate Premium Ad-Free ($4.99/mo)
            </button>
          ) : (
            <button
              onClick={() => {
                updateSubscription('free');
                setMessage('Subscription updated to Free Plan.');
              }}
              className="bg-gray-800 text-gray-300 text-xs px-4 py-2 rounded-xl hover:bg-gray-700"
            >
              Switch to Free Plan
            </button>
          )}
        </div>
      </div>

      {/* Premium TVmaze API & Feeds Integration */}
      {user.plan === 'premium' && (
        <div className="bg-gradient-to-r from-amber-950/40 via-gray-900 to-gray-950 border border-amber-500/30 p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
            <h4 className="font-bold text-amber-300 text-sm flex items-center gap-2">
              <Crown className="w-4 h-4 fill-amber-400 text-amber-400" /> TVmaze Integration & Personal Feeds
            </h4>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full font-bold uppercase border border-amber-500/30">
              Premium Exclusive
            </span>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">
            Your TVmaze API key grants external applications read/write access to your TVmaze account to retrieve followed shows, mark episodes as watched, and sync calendar feeds.
          </p>

          <div className="space-y-3 bg-black/40 p-4 rounded-xl border border-gray-800 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 font-semibold">TVmaze Integration Status:</span>
              <span className="bg-emerald-950 text-emerald-300 font-mono text-[11px] px-2.5 py-1 rounded border border-emerald-800 flex items-center gap-1.5 font-bold">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Active & Verified (ENSR...1hD)
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="/api/tvmaze?action=ical"
                target="_blank"
                rel="noreferrer"
                className="bg-gray-800 hover:bg-gray-700 text-cyan-300 font-semibold text-[11px] px-3 py-1.5 rounded-lg border border-gray-700 flex items-center gap-1.5 transition-colors"
              >
                📅 iCal Calendar Feed
              </a>
              <a
                href="/api/tvmaze?action=rss"
                target="_blank"
                rel="noreferrer"
                className="bg-gray-800 hover:bg-gray-700 text-amber-300 font-semibold text-[11px] px-3 py-1.5 rounded-lg border border-gray-700 flex items-center gap-1.5 transition-colors"
              >
                📡 RSS Updates Feed
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Admin Panel Quick Access */}
      {user.role === 'admin' && (
        <div className="bg-cyan-950/40 border border-cyan-800/60 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <h4 className="font-bold text-cyan-300 text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> Administrator Role Detected
            </h4>
            <p className="text-xs text-cyan-200/70 mt-1">
              Configure TMDB API keys, manage advertising rules, edit policies, and view user analytics.
            </p>
          </div>
          <Link
            href="/admin"
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow shrink-0"
          >
            Open Admin Panel
          </Link>
        </div>
      )}

      {/* Account & Data Deletion */}
      <div className="bg-red-950/20 border border-red-900/40 p-5 rounded-2xl space-y-3">
        <h4 className="font-bold text-red-400 text-sm flex items-center gap-2">
          <Trash2 className="w-4 h-4" /> Account & Data Deletion Request
        </h4>
        <p className="text-xs text-gray-400">
          Pursuant to privacy regulations, you have the right to request full deletion of your account and watchlist data.
        </p>
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors"
        >
          Delete Account & Remove Data
        </button>
      </div>
    </div>
  );
}
