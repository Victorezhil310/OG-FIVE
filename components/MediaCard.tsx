'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Bookmark, Check } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import { getImageUrl } from '@/lib/tmdb';
import { useStore } from '@/lib/store';

interface MediaCardProps {
  item: MediaItem;
}

export default function MediaCard({ item }: MediaCardProps) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useStore();
  const mediaType = item.media_type || (item.title ? 'movie' : 'tv');
  const title = item.title || item.name || 'Untitled';
  const releaseDate = item.release_date || item.first_air_date || '';
  const year = releaseDate ? new Date(releaseDate).getFullYear() : '';
  const posterUrl = getImageUrl(item.poster_path);
  const inWatchlist = isInWatchlist(item.id, mediaType);

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(item.id, mediaType);
    } else {
      addToWatchlist({
        id: item.id,
        media_type: mediaType,
        title,
        poster_path: item.poster_path,
        vote_average: item.vote_average,
        release_date: releaseDate,
      });
    }
  };

  const href = `/${mediaType}/${item.id}`;

  return (
    <Link href={href} className="group relative block rounded-xl overflow-hidden bg-gray-900 border border-gray-800/80 hover:border-gray-700 transition-all duration-300 hover:shadow-xl hover:shadow-red-950/20 hover:-translate-y-1">
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-gray-950">
        <Image
          src={posterUrl}
          alt={title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          unoptimized
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-black/30 opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Rating Badge */}
        {item.vote_average > 0 && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10 text-xs font-semibold text-amber-400">
            <Star className="w-3 h-3 fill-amber-400" />
            {item.vote_average.toFixed(1)}
          </div>
        )}

        {/* Watchlist Toggle Button */}
        <button
          onClick={handleWatchlistToggle}
          className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-md border transition-all ${
            inWatchlist
              ? 'bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/30'
              : 'bg-black/60 border-white/20 text-white hover:bg-red-600 hover:border-red-500'
          }`}
          title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
        >
          {inWatchlist ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
        </button>

        {/* Media Type Badge */}
        <div className="absolute bottom-2 left-2">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-600/80 text-white shadow">
            {mediaType}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="font-semibold text-sm text-white line-clamp-1 group-hover:text-red-400 transition-colors">
          {title}
        </h3>
        <p className="text-xs text-gray-400 mt-1 flex items-center justify-between">
          <span>{year || 'N/A'}</span>
          <span className="text-[10px] text-gray-500">Info & Details</span>
        </p>
      </div>
    </Link>
  );
}
