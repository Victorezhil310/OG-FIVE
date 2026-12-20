import React from 'react';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { getUpcomingMovies } from '@/lib/tmdb';
import { Calendar } from 'lucide-react';

export const revalidate = 3600;

export default async function UpcomingPage() {
  const upcoming = await getUpcomingMovies();

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Upcoming Releases</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Be the first to know about upcoming theatrical and streaming releases.
            </p>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {upcoming.map((item) => (
          <MediaCard key={`up-${item.id}`} item={{ ...item, media_type: 'movie' }} />
        ))}
      </div>
    </div>
  );
}
