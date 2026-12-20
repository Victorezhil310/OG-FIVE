'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, WatchlistItem, MediaType, AppSettings } from './types';

interface StoreContextType {
  user: User | null;
  watchlist: WatchlistItem[];
  settings: AppSettings;
  login: (email: string, role?: 'admin' | 'user', plan?: 'free' | 'premium') => void;
  logout: () => void;
  updateSubscription: (plan: 'free' | 'premium') => void;
  addToWatchlist: (item: { id: number; media_type: MediaType; title: string; poster_path: string | null; vote_average: number; release_date?: string }) => void;
  removeFromWatchlist: (id: number, media_type: MediaType) => void;
  isInWatchlist: (id: number, media_type: MediaType) => boolean;
  deleteAccount: () => void;
}

const defaultSettings: AppSettings = {
  enableAds: true,
  adPlacement: 'banner',
  siteName: 'OGI Entertainment',
  contactEmail: 'support@ogi-entertainment.com',
  aboutText: '',
  privacyPolicy: '',
  termsConditions: '',
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('ogi_user');
      if (savedUser) setUser(JSON.parse(savedUser));

      const savedWatchlist = localStorage.getItem('ogi_watchlist');
      if (savedWatchlist) setWatchlist(JSON.parse(savedWatchlist));

      fetch('/api/admin/config')
        .then((res) => res.json())
        .then((data) => {
          if (data.settings) setSettings(data.settings);
        })
        .catch(() => {});
    } catch (e) {
      console.error('Error loading stored state:', e);
    }
  }, []);

  const login = (email: string, role: 'admin' | 'user' = 'user', plan: 'free' | 'premium' = 'free') => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name: email.split('@')[0],
      role,
      plan,
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    localStorage.setItem('ogi_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ogi_user');
  };

  const updateSubscription = (plan: 'free' | 'premium') => {
    if (!user) {
      login('guest@ogi.com', 'user', plan);
      return;
    }
    const updated = { ...user, plan };
    setUser(updated);
    localStorage.setItem('ogi_user', JSON.stringify(updated));
  };

  const addToWatchlist = (item: { id: number; media_type: MediaType; title: string; poster_path: string | null; vote_average: number; release_date?: string }) => {
    if (isInWatchlist(item.id, item.media_type)) return;
    const newItem: WatchlistItem = {
      ...item,
      addedAt: new Date().toISOString(),
    };
    const updated = [newItem, ...watchlist];
    setWatchlist(updated);
    localStorage.setItem('ogi_watchlist', JSON.stringify(updated));
  };

  const removeFromWatchlist = (id: number, media_type: MediaType) => {
    const updated = watchlist.filter((w) => !(w.id === id && w.media_type === media_type));
    setWatchlist(updated);
    localStorage.setItem('ogi_watchlist', JSON.stringify(updated));
  };

  const isInWatchlist = (id: number, media_type: MediaType) => {
    return watchlist.some((w) => w.id === id && w.media_type === media_type);
  };

  const deleteAccount = () => {
    setUser(null);
    setWatchlist([]);
    localStorage.removeItem('ogi_user');
    localStorage.removeItem('ogi_watchlist');
  };

  return (
    <StoreContext.Provider
      value={{
        user,
        watchlist,
        settings,
        login,
        logout,
        updateSubscription,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        deleteAccount,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
