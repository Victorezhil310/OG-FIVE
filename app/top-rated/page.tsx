import React from 'react';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { getTopRatedMovies, getTopRatedTV } from '@/lib/tmdb';
import { Star } from 'lucide-react';

export const revalidate = 3600;

export default async function TopRatedPage() {
  const [movies, tv] = await Promise.all([getTopRatedMovies(), getTopRatedTV()]);
  const topRated = [...movies, ...tv].sort((a, b) => b.vote_average - a.vote_average);

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Top Rated Masterpieces</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Critically acclaimed titles with the highest ratings on TMDB.
            </p>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {topRated.map((item) => (
          <MediaCard key={`${item.media_type}-${item.id}`} item={item} />
        ))}
      </div>
    </div>
  );
}
