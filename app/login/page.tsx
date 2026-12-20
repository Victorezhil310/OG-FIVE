'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { User, Lock, Mail, ShieldAlert, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useStore();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    login(email);
    router.push('/profile');
  };

  const handleQuickAdminLogin = () => {
    login('admin@ogi.com', 'admin', 'premium');
    router.push('/admin');
  };

  const handleQuickDemoLogin = () => {
    login('demo@ogi.com', 'user', 'free');
    router.push('/profile');
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 mx-auto flex items-center justify-center text-white font-black text-2xl shadow-xl">
          OG
        </div>
        <h1 className="text-2xl font-black text-white">
          {isRegister ? 'Create Your OGI Account' : 'Welcome Back to OGI'}
        </h1>
        <p className="text-xs text-gray-400">
          Save your favorite movies and TV shows, sync watchlists across devices, and manage your subscription.
        </p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl space-y-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-gray-950 text-white text-sm pl-10 pr-4 py-2.5 rounded-xl border border-gray-800 focus:outline-none focus:border-red-500"
              />
              <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-950 text-white text-sm pl-10 pr-4 py-2.5 rounded-xl border border-gray-800 focus:outline-none focus:border-red-500"
              />
              <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm py-3 rounded-xl transition-all shadow-lg shadow-red-950/50 flex items-center justify-center gap-2"
          >
            {isRegister ? 'Sign Up' : 'Sign In'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-800"></div>
          <span className="flex-shrink mx-4 text-[10px] uppercase font-bold text-gray-500">
            Quick Access Demo Shortcuts
          </span>
          <div className="flex-grow border-t border-gray-800"></div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleQuickAdminLogin}
            className="flex items-center justify-center gap-1.5 bg-cyan-950/60 hover:bg-cyan-900/80 border border-cyan-800 text-cyan-300 font-semibold text-xs py-2 rounded-xl transition-all"
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Admin Login
          </button>

          <button
            onClick={handleQuickDemoLogin}
            className="flex items-center justify-center gap-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold text-xs py-2 rounded-xl transition-all"
          >
            <User className="w-3.5 h-3.5" /> Demo User
          </button>
        </div>

        <div className="pt-2 text-center text-xs text-gray-400">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-red-400 font-bold hover:underline"
          >
            {isRegister ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
}
