import React from 'react';
import HeroBanner from '@/components/HeroBanner';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import TmdbSetupBanner from '@/components/TmdbSetupBanner';
import CollectionsHub from '@/components/CollectionsHub';
import ContinueWatchingSection from '@/components/ContinueWatchingSection';
import { getTrending, getPopularMovies, getPopularTV, getTopRatedMovies, getUpcomingMovies } from '@/lib/tmdb';
import { Flame, Film, Tv, Star, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 3600;

export default async function HomePage() {
  const [trending, popularMovies, popularTV, topRated, upcoming] = await Promise.all([
    getTrending('all'),
    getPopularMovies(),
    getPopularTV(),
    getTopRatedMovies(),
    getUpcomingMovies(),
  ]);

  const heroItem = trending[0] || popularMovies[0];

  return (
    <div className="space-y-10 pb-10">
      <TmdbSetupBanner />

      {/* Hero Section */}
      {heroItem && <HeroBanner item={heroItem} />}

      {/* Continue Watching Section */}
      <ContinueWatchingSection />

      {/* Ad Placement */}
      <AdBanner placement="banner" />

      {/* Section 1: Trending Now */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-bold text-white tracking-tight">Trending Today</h2>
          </div>
          <Link
            href="/trending"
            className="text-xs font-semibold text-gray-400 hover:text-red-400 flex items-center gap-1 transition-colors"
          >
            See All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {trending.slice(0, 6).map((item) => (
            <MediaCard key={`${item.media_type}-${item.id}`} item={item} />
          ))}
        </div>
      </section>

      {/* Section 2: Popular Movies */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-bold text-white tracking-tight">Popular Movies</h2>
          </div>
          <Link
            href="/movies"
            className="text-xs font-semibold text-gray-400 hover:text-red-400 flex items-center gap-1 transition-colors"
          >
            Explore Movies <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularMovies.slice(0, 6).map((item) => (
            <MediaCard key={`movie-${item.id}`} item={item} />
          ))}
        </div>
      </section>

      {/* Section 3: Popular TV Series */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tv className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Popular TV Series</h2>
          </div>
          <Link
            href="/tv"
            className="text-xs font-semibold text-gray-400 hover:text-cyan-400 flex items-center gap-1 transition-colors"
          >
            Explore Series <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularTV.slice(0, 6).map((item) => (
            <MediaCard key={`tv-${item.id}`} item={item} />
          ))}
        </div>
      </section>

      {/* Mid Page Ad */}
      <AdBanner placement="inline" />

      {/* Studios & Networks Collections Hub */}
      <CollectionsHub />

      {/* Section 4: Top Rated Movies */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Top Rated Masterpieces</h2>
          </div>
          <Link
            href="/top-rated"
            className="text-xs font-semibold text-gray-400 hover:text-amber-400 flex items-center gap-1 transition-colors"
          >
            View Top Rated <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {topRated.slice(0, 6).map((item) => (
            <MediaCard key={`top-${item.id}`} item={item} />
          ))}
        </div>
      </section>

      {/* Section 5: Upcoming Releases */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">Upcoming Releases</h2>
          </div>
          <Link
            href="/upcoming"
            className="text-xs font-semibold text-gray-400 hover:text-purple-400 flex items-center gap-1 transition-colors"
          >
            Upcoming Slate <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {upcoming.slice(0, 6).map((item) => (
            <MediaCard key={`up-${item.id}`} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
