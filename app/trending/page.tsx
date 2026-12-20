import React from 'react';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { getTrending } from '@/lib/tmdb';
import { Flame } from 'lucide-react';

export const revalidate = 3600;

export default async function TrendingPage() {
  const trending = await getTrending('all');

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
            <Flame className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Trending Entertainment</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              The hottest movies and TV shows capturing worldwide audience attention today.
            </p>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {trending.map((item) => (
          <MediaCard key={`${item.media_type}-${item.id}`} item={item} />
        ))}
      </div>
    </div>
  );
}
