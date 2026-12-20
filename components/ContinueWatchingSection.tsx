'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { getImageUrl } from '@/lib/tmdb';
import { Play, RotateCcw, X, Clock } from 'lucide-react';

export default function ContinueWatchingSection() {
  const { watchHistory, removeFromWatchHistory } = useStore();

  if (!watchHistory || watchHistory.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4 my-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-red-500" />
          <h2 className="text-xl font-bold text-white tracking-tight">Continue Watching</h2>
        </div>
        <span className="text-xs text-gray-400">{watchHistory.length} Titles in History</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {watchHistory.slice(0, 4).map((item) => {
          const backdropUrl = getImageUrl(item.backdropPath || item.posterPath, 'w500');
          const percent = Math.min(
            100,
            Math.floor((item.lastPositionSeconds / (item.durationSeconds || 120)) * 100)
          );
          const playHref = `/play/${item.mediaType}/${item.mediaId}`;

          return (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 space-y-2 shadow-xl hover:border-red-600/50 transition-all"
            >
              <div className="relative aspect-video w-full bg-gray-950">
                <Image
                  src={backdropUrl}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform brightness-90"
                  unoptimized
                />

                {/* Overlay Play Button */}
                <Link
                  href={playHref}
                  className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-2xl opacity-90 group-hover:scale-110 transition-transform"
                >
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </Link>

                <button
                  onClick={() => removeFromWatchHistory(item.mediaId, item.mediaType)}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-gray-400 hover:text-white"
                  title="Remove from Continue Watching"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-950">
                  <div
                    className="h-full bg-red-600 transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              <div className="p-3 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white line-clamp-1">{item.title}</h4>
                  <p className="text-[10px] text-gray-400">
                    {Math.floor(item.lastPositionSeconds / 60)} min watched ({percent}%)
                  </p>
                </div>

                <Link
                  href={playHref}
                  className="p-1.5 text-xs font-bold text-red-400 hover:underline flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Resume
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
