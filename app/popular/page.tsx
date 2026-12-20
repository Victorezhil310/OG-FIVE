import React from 'react';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { getPopularMovies, getPopularTV } from '@/lib/tmdb';
import { Sparkles } from 'lucide-react';

export const revalidate = 3600;

export default async function PopularPage() {
  const [movies, tv] = await Promise.all([getPopularMovies(), getPopularTV()]);
  const popular = [...movies, ...tv];

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Most Popular Titles</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Fan-favorite movies and series ranked by overall popularity and rating.
            </p>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {popular.map((item) => (
          <MediaCard key={`${item.media_type}-${item.id}`} item={item} />
        ))}
      </div>
    </div>
  );
}
