'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { getImageUrl } from '@/lib/tmdb';
import { Bookmark, Trash2, Star, Film } from 'lucide-react';
import AdBanner from '@/components/AdBanner';

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useStore();

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
            <Bookmark className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">My Watchlist</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Saved movies and TV series to watch later ({watchlist.length} items saved).
            </p>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      {watchlist.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {watchlist.map((item) => {
            const posterUrl = getImageUrl(item.poster_path);
            const href = `/${item.media_type}/${item.id}`;

            return (
              <div key={`${item.media_type}-${item.id}`} className="group relative rounded-xl overflow-hidden bg-gray-900 border border-gray-800">
                <Link href={href} className="block relative aspect-[2/3] w-full bg-gray-950">
                  <Image src={posterUrl} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform" unoptimized />
                  <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-amber-400 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {item.vote_average.toFixed(1)}
                  </div>
                </Link>

                <div className="p-3 flex items-center justify-between">
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-white line-clamp-1">{item.title}</h4>
                    <span className="text-[10px] text-gray-400 uppercase font-semibold">{item.media_type}</span>
                  </div>
                  <button
                    onClick={() => removeFromWatchlist(item.id, item.media_type)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Remove item"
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
          <h3 className="text-lg font-bold text-white">Your Watchlist is Empty</h3>
          <p className="text-xs text-gray-400">
            Browse movies and TV series and click the bookmark icon to save titles to your personal watchlist.
          </p>
          <Link href="/movies" className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all">
            Explore Movies Catalog
          </Link>
        </div>
      )}
    </div>
  );
}
