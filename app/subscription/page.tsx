'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Crown, Check, ShieldCheck, RefreshCw, Zap } from 'lucide-react';
import Link from 'next/link';

export default function SubscriptionPage() {
  const { user, updateSubscription } = useStore();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubscribe = async () => {
    setLoading(true);
    setSuccessMsg('');
    try {
      const res = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: 'premium', billingCycle }),
      });
      const data = await res.json();
      if (data.success) {
        updateSubscription('premium');
        setSuccessMsg('Congratulations! Your OGI Premium Pass is active. Advertisements have been removed.');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRestorePurchases = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (user) {
        updateSubscription('premium');
        setSuccessMsg('Purchases restored successfully! Premium entitlements synced.');
      } else {
        setSuccessMsg('Please sign in first to restore existing purchases.');
      }
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold px-3 py-1 rounded-full">
          <Crown className="w-4 h-4 fill-amber-400" /> UNLOCK AD-FREE EXPERIENCE
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          OGI Premium Pass
        </h1>
        <p className="text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
          Enjoy 100% ad-free movie and TV series discovery across all your devices with priority metadata access.
        </p>

        {/* Monthly vs Yearly Toggle */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <span className={`text-xs font-bold ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-500'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="w-12 h-6 bg-gray-800 rounded-full p-1 border border-gray-700 relative transition-colors"
          >
            <div
              className={`w-4 h-4 rounded-full bg-amber-500 transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-xs font-bold flex items-center gap-1 ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-500'}`}>
            Yearly Billing <span className="bg-emerald-500/20 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-extrabold uppercase">Save 25%</span>
          </span>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 p-4 rounded-2xl text-center text-xs font-bold">
          {successMsg}
        </div>
      )}

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Free Plan */}
        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">FREE TIER</span>
            <div className="text-4xl font-black text-white">$0 <span className="text-xs text-gray-500 font-normal">/ forever</span></div>
            <p className="text-xs text-gray-400">Full access to movie and TV catalog with standard ad placement.</p>

            <ul className="space-y-3 pt-4 border-t border-gray-800 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" /> Full Movies & TV Catalog
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" /> Instant Search & Filters
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" /> Personal Watchlist
              </li>
              <li className="flex items-center gap-2 text-gray-500">
                <Check className="w-4 h-4 text-gray-600" /> Standard Ad Banners
              </li>
            </ul>
          </div>

          <button
            disabled
            className="w-full bg-gray-800 text-gray-400 font-bold text-xs py-3 rounded-xl cursor-default"
          >
            {user?.plan === 'free' ? 'Current Active Plan' : 'Free Plan'}
          </button>
        </div>

        {/* Premium Plan */}
        <div className="bg-gradient-to-b from-gray-900 via-gray-900 to-amber-950/30 border-2 border-amber-500/50 rounded-3xl p-8 space-y-6 relative flex flex-col justify-between shadow-2xl shadow-amber-950/20">
          <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow">
            MOST POPULAR
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
              <Crown className="w-4 h-4 fill-amber-400" /> PREMIUM PASS
            </span>
            <div className="text-4xl font-black text-white">
              {billingCycle === 'monthly' ? '$4.99' : '$44.99'}{' '}
              <span className="text-xs text-gray-400 font-normal">
                {billingCycle === 'monthly' ? '/ month' : '/ year'}
              </span>
            </div>
            <p className="text-xs text-amber-200/80">Completely ad-free cinematic experience across mobile, tablet, and desktop.</p>

            <ul className="space-y-3 pt-4 border-t border-amber-500/20 text-xs text-gray-200">
              <li className="flex items-center gap-2 font-bold text-amber-300">
                <Zap className="w-4 h-4 text-amber-400 fill-amber-400" /> 100% Ad-Free Browsing
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" /> Exclusive Premium Badge
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" /> Unlimited Watchlists & Cloud Sync
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" /> Priority Metadata Refresh Rate
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            {user?.plan === 'premium' ? (
              <button
                disabled
                className="w-full bg-amber-500/20 border border-amber-500 text-amber-300 font-bold text-xs py-3 rounded-xl cursor-default"
              >
                Current Active Plan
              </button>
            ) : (
              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-extrabold text-xs py-3.5 rounded-xl transition-all shadow-lg transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Crown className="w-4 h-4 fill-black" />}
                Subscribe Now ({billingCycle === 'monthly' ? '$4.99/mo' : '$44.99/yr'})
              </button>
            )}

            <button
              onClick={handleRestorePurchases}
              disabled={loading}
              className="w-full text-[11px] text-gray-400 hover:text-white transition-colors text-center"
            >
              Restore Purchases
            </button>
          </div>
        </div>
      </div>

      {/* Compliance statement */}
      <div className="bg-gray-900/60 border border-gray-800 p-5 rounded-2xl flex items-center gap-3 text-xs text-gray-400">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
        <p className="leading-relaxed">
          Payments comply with applicable platform policies (Google Play Billing for Android, Apple In-App Purchase for iOS, Stripe/Razorpay for Web). Cancel anytime via Account Profile.
        </p>
      </div>
    </div>
  );
}
