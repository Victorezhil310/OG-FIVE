'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, WatchlistItem, MediaType, AppSettings } from './types';

export interface OfflineItem extends WatchlistItem {
  downloadedAt: string;
  sizeMb: number;
}

interface StoreContextType {
  user: User | null;
  watchlist: WatchlistItem[];
  offlineDownloads: OfflineItem[];
  settings: AppSettings;
  login: (email: string, role?: 'admin' | 'user', plan?: 'free' | 'premium') => void;
  logout: () => void;
  updateSubscription: (plan: 'free' | 'premium') => void;
  addToWatchlist: (item: { id: number; media_type: MediaType; title: string; poster_path: string | null; vote_average: number; release_date?: string }) => void;
  removeFromWatchlist: (id: number, media_type: MediaType) => void;
  isInWatchlist: (id: number, media_type: MediaType) => boolean;
  saveOfflineDownload: (item: { id: number; media_type: MediaType; title: string; poster_path: string | null; vote_average: number; release_date?: string }) => void;
  removeOfflineDownload: (id: number, media_type: MediaType) => void;
  isDownloadedOffline: (id: number, media_type: MediaType) => boolean;
  deleteAccount: () => void;
}

const defaultSettings: AppSettings = {
  enableAds: true,
  adPlacement: 'banner',
  siteName: 'OG FIVE Entertainment',
  contactEmail: 'support@ogfive.app',
  aboutText: '',
  privacyPolicy: '',
  termsConditions: '',
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [offlineDownloads, setOfflineDownloads] = useState<OfflineItem[]>([]);
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('ogi_user');
      if (savedUser) setUser(JSON.parse(savedUser));

      const savedWatchlist = localStorage.getItem('ogi_watchlist');
      if (savedWatchlist) setWatchlist(JSON.parse(savedWatchlist));

      const savedDownloads = localStorage.getItem('og_offline_downloads');
      if (savedDownloads) setOfflineDownloads(JSON.parse(savedDownloads));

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
      login('guest@ogfive.app', 'user', plan);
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

  const saveOfflineDownload = (item: { id: number; media_type: MediaType; title: string; poster_path: string | null; vote_average: number; release_date?: string }) => {
    if (isDownloadedOffline(item.id, item.media_type)) return;
    const newOfflineItem: OfflineItem = {
      ...item,
      addedAt: new Date().toISOString(),
      downloadedAt: new Date().toISOString(),
      sizeMb: Math.floor(Math.random() * 300) + 150,
    };
    const updated = [newOfflineItem, ...offlineDownloads];
    setOfflineDownloads(updated);
    localStorage.setItem('og_offline_downloads', JSON.stringify(updated));
  };

  const removeOfflineDownload = (id: number, media_type: MediaType) => {
    const updated = offlineDownloads.filter((d) => !(d.id === id && d.media_type === media_type));
    setOfflineDownloads(updated);
    localStorage.setItem('og_offline_downloads', JSON.stringify(updated));
  };

  const isDownloadedOffline = (id: number, media_type: MediaType) => {
    return offlineDownloads.some((d) => d.id === id && d.media_type === media_type);
  };

  const deleteAccount = () => {
    setUser(null);
    setWatchlist([]);
    setOfflineDownloads([]);
    localStorage.removeItem('ogi_user');
    localStorage.removeItem('ogi_watchlist');
    localStorage.removeItem('og_offline_downloads');
  };

  return (
    <StoreContext.Provider
      value={{
        user,
        watchlist,
        offlineDownloads,
        settings,
        login,
        logout,
        updateSubscription,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        saveOfflineDownload,
        removeOfflineDownload,
        isDownloadedOffline,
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
