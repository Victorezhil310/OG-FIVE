'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { getImageUrl } from '@/lib/tmdb';
import { Bookmark, Trash2, Star, Film, Download, Play, HardDrive } from 'lucide-react';
import AdBanner from '@/components/AdBanner';
import PlayableVideoModal from '@/components/PlayableVideoModal';

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist, offlineDownloads, removeOfflineDownload } = useStore();
  const [activeTab, setActiveTab] = useState<'watchlist' | 'offline'>('watchlist');
  const [activeOfflinePlayer, setActiveOfflinePlayer] = useState<{ title: string; searchQuery: string } | null>(null);

  const displayList = activeTab === 'watchlist' ? watchlist : offlineDownloads;

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
              {activeTab === 'watchlist' ? (
                <Bookmark className="w-5 h-5 text-amber-400" />
              ) : (
                <HardDrive className="w-5 h-5 text-cyan-400" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">
                {activeTab === 'watchlist' ? 'My Watchlist' : 'Offline Storage Library'}
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">
                {activeTab === 'watchlist'
                  ? `Saved titles to watch later (${watchlist.length} saved)`
                  : `Downloaded titles stored for offline playback (${offlineDownloads.length} stored)`}
              </p>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex gap-2 bg-gray-900 p-1 rounded-xl border border-gray-800">
            <button
              onClick={() => setActiveTab('watchlist')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'watchlist'
                  ? 'bg-amber-500 text-black shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" /> Watchlist ({watchlist.length})
            </button>

            <button
              onClick={() => setActiveTab('offline')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'offline'
                  ? 'bg-cyan-600 text-white shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Download className="w-3.5 h-3.5" /> Offline Storage ({offlineDownloads.length})
            </button>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      {displayList.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {displayList.map((item) => {
            const posterUrl = getImageUrl(item.poster_path);
            const href = `/${item.media_type}/${item.id}`;

            return (
              <div key={`${item.media_type}-${item.id}`} className="group relative rounded-xl overflow-hidden bg-gray-900 border border-gray-800 space-y-2">
                <div className="block relative aspect-[2/3] w-full bg-gray-950">
                  <Link href={href}>
                    <Image src={posterUrl} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform" unoptimized />
                  </Link>

                  <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-amber-400 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {item.vote_average.toFixed(1)}
                  </div>

                  {activeTab === 'offline' && (
                    <button
                      onClick={() =>
                        setActiveOfflinePlayer({
                          title: item.title,
                          searchQuery: `${item.title} official trailer`,
                        })
                      }
                      className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-2xl opacity-90 hover:scale-110 transition-transform"
                      title="Play Offline Stream"
                    >
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </button>
                  )}
                </div>

                <div className="p-3 flex items-center justify-between">
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-white line-clamp-1">{item.title}</h4>
                    <span className="text-[10px] text-gray-400 uppercase font-semibold">{item.media_type}</span>
                  </div>

                  <button
                    onClick={() =>
                      activeTab === 'watchlist'
                        ? removeFromWatchlist(item.id, item.media_type)
                        : removeOfflineDownload(item.id, item.media_type)
                    }
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-12 text-center max-w-md mx-auto space-y-4">
          <Film className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">
            {activeTab === 'watchlist' ? 'Your Watchlist is Empty' : 'No Offline Downloads Stored'}
          </h3>
          <p className="text-xs text-gray-400">
            {activeTab === 'watchlist'
              ? 'Browse movies and TV series and click the bookmark icon to save titles to your watchlist.'
              : 'Click "Download Offline" on any movie or TV series page to store streams for offline viewing.'}
          </p>
          <Link href="/movies" className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all">
            Explore Catalog
          </Link>
        </div>
      )}

      {/* Playable Video Modal for Offline Items */}
      {activeOfflinePlayer && (
        <PlayableVideoModal
          isOpen={Boolean(activeOfflinePlayer)}
          onClose={() => setActiveOfflinePlayer(null)}
          title={`[OFFLINE STORED] ${activeOfflinePlayer.title}`}
          searchQuery={activeOfflinePlayer.searchQuery}
        />
      )}
    </div>
  );
}
