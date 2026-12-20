import React from 'react';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { getPopularMovies, getTopRatedMovies, getNowPlayingMovies, getUpcomingMovies } from '@/lib/tmdb';
import { Film } from 'lucide-react';

export const revalidate = 3600;

export default async function MoviesPage() {
  const [popular, topRated, nowPlaying, upcoming] = await Promise.all([
    getPopularMovies(),
    getTopRatedMovies(),
    getNowPlayingMovies(),
    getUpcomingMovies(),
  ]);

  const allMovies = [...popular, ...topRated, ...nowPlaying, ...upcoming];
  // Deduplicate
  const uniqueMovies = Array.from(new Map(allMovies.map((m) => [m.id, m])).values());

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center">
            <Film className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Movies Discovery</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Explore thousands of feature films, blockbusters, and indie hits.
            </p>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {uniqueMovies.map((item) => (
          <MediaCard key={item.id} item={{ ...item, media_type: 'movie' }} />
        ))}
      </div>
    </div>
  );
}
