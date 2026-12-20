import React from 'react';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { getPopularTV, getTopRatedTV, getAiringTodayTV } from '@/lib/tmdb';
import { getPopularTvmazeShows } from '@/lib/tvmaze';
import { Tv, Sparkles } from 'lucide-react';

export const revalidate = 3600;

export default async function TVSeriesPage() {
  const [popular, topRated, airingToday, tvmazeShows] = await Promise.all([
    getPopularTV(),
    getTopRatedTV(),
    getAiringTodayTV(),
    getPopularTvmazeShows(0),
  ]);

  const allSeries = [...popular, ...topRated, ...airingToday, ...tvmazeShows];
  const uniqueSeries = Array.from(new Map(allSeries.map((s) => [s.id, s])).values());

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center">
            <Tv className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
              TV Series Catalog <span className="text-xs bg-cyan-950 text-cyan-300 font-bold px-2 py-0.5 rounded border border-cyan-800">TMDB + TVmaze</span>
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Discover television series, anime, and mini-series powered by TMDB & TVmaze public catalog.
            </p>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {uniqueSeries.map((item) => (
          <MediaCard key={item.id} item={{ ...item, media_type: 'tv' }} />
        ))}
      </div>
    </div>
  );
}
