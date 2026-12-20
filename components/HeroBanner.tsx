'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Play, Bookmark, Check, Info } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import { getImageUrl } from '@/lib/tmdb';
import { useStore } from '@/lib/store';

interface HeroBannerProps {
  item: MediaItem;
}

export default function HeroBanner({ item }: HeroBannerProps) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useStore();
  const [showTrailerModal, setShowTrailerModal] = useState(false);

  const mediaType = item.media_type || (item.title ? 'movie' : 'tv');
  const title = item.title || item.name || 'Featured Title';
  const backdropUrl = getImageUrl(item.backdrop_path, 'original');
  const releaseDate = item.release_date || item.first_air_date || '';
  const year = releaseDate ? new Date(releaseDate).getFullYear() : '';
  const inWatchlist = isInWatchlist(item.id, mediaType);

  const handleWatchlistToggle = () => {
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

  return (
    <div className="relative w-full h-[70vh] min-h-[480px] max-h-[650px] overflow-hidden rounded-3xl border border-gray-800/60 my-4">
      {/* Backdrop Image */}
      <div className="absolute inset-0">
        <Image
          src={backdropUrl}
          alt={title}
          fill
          priority
          className="object-cover object-center scale-105 filter brightness-75"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/70 to-transparent" />
      </div>

      {/* Info Container */}
      <div className="absolute inset-0 flex items-end p-6 sm:p-10 lg:p-14">
        <div className="max-w-2xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-widest shadow">
              FEATURED {mediaType}
            </span>
            {item.vote_average > 0 && (
              <span className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30 text-xs font-bold text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {item.vote_average.toFixed(1)} TMDB
              </span>
            )}
            {year && <span className="text-gray-300 text-sm font-medium">{year}</span>}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight line-clamp-2 drop-shadow-md">
            {title}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base line-clamp-3 leading-relaxed font-normal">
            {item.overview}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/${mediaType}/${item.id}`}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-red-900/40 transition-all hover:scale-105"
            >
              <Info className="w-4 h-4" /> View Full Details
            </Link>

            <button
              onClick={() => setShowTrailerModal(true)}
              className="flex items-center gap-2 bg-gray-800/90 hover:bg-gray-700 text-white font-semibold text-sm px-5 py-3 rounded-xl border border-gray-700 transition-all"
            >
              <Play className="w-4 h-4 text-red-500 fill-red-500" /> Watch Trailer
            </button>

            <button
              onClick={handleWatchlistToggle}
              className={`p-3 rounded-xl border transition-all ${
                inWatchlist
                  ? 'bg-amber-500 border-amber-400 text-black'
                  : 'bg-gray-900/80 border-gray-700 text-white hover:bg-gray-800'
              }`}
              title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              {inWatchlist ? <Check className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-3xl w-full relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">{title} - Official Trailer</h3>
              <button
                onClick={() => setShowTrailerModal(false)}
                className="text-gray-400 hover:text-white font-bold text-xl px-2"
              >
                &times;
              </button>
            </div>
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/YoHD9XEInc0?autoplay=1`}
                title="Trailer"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-xs text-gray-500 mt-3 text-center">
              Official trailer provided for promotional & discovery purposes via YouTube.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
