import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { getTVDetails, getImageUrl } from '@/lib/tmdb';
import { Star, Calendar, Play, Tv, ShieldCheck, User, Layers } from 'lucide-react';
import EpisodeGuide from '@/components/EpisodeGuide';
import DownloadOfflineButton from '@/components/DownloadOfflineButton';

export const revalidate = 3600;

export default async function TVDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const series = await getTVDetails(Number(id));

  if (!series) {
    return (
      <div className="py-20 text-center text-gray-400 space-y-4">
        <h2 className="text-xl font-bold text-white">TV Series Not Found</h2>
        <p className="text-xs">The requested series ID could not be loaded from TMDB.</p>
        <Link href="/tv" className="inline-block bg-red-600 text-white text-xs px-4 py-2 rounded-lg font-semibold">
          Back to TV Series Catalog
        </Link>
      </div>
    );
  }

  const backdropUrl = getImageUrl(series.backdrop_path, 'original');
  const posterUrl = getImageUrl(series.poster_path);
  const firstAirYear = series.first_air_date ? new Date(series.first_air_date).getFullYear() : 'N/A';
  const creator = series.crew?.find((c) => c.job === 'Creator' || c.department === 'Writing')?.name || 'N/A';
  const trailerKey = series.trailers?.[0]?.key || 'HhesaQXLuRY';

  return (
    <div className="space-y-10 pb-10">
      {/* Hero Backdrop Header */}
      <div className="relative w-full min-h-[480px] rounded-3xl overflow-hidden border border-gray-800 my-2">
        <Image
          src={backdropUrl}
          alt={series.name || 'Backdrop'}
          fill
          priority
          className="object-cover object-center filter brightness-50"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/70 to-transparent" />

        {/* Content Container */}
        <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6">
            {/* Poster */}
            <div className="relative w-36 sm:w-48 aspect-[2/3] rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl shrink-0 hidden sm:block">
              <Image src={posterUrl} alt={series.name || ''} fill className="object-cover" unoptimized />
            </div>

            {/* Series Info */}
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded uppercase">
                  TV SERIES
                </span>
                {series.vote_average > 0 && (
                  <span className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30 text-xs font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {series.vote_average.toFixed(1)} / 10
                  </span>
                )}
                <span className="text-gray-300 text-xs flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" /> First Aired {firstAirYear}
                </span>
                {Boolean(series.number_of_seasons) && (
                  <span className="text-cyan-400 font-semibold text-xs flex items-center gap-1 bg-cyan-950/60 border border-cyan-800 px-2 py-0.5 rounded-full">
                    <Layers className="w-3.5 h-3.5" /> {series.number_of_seasons} Seasons ({series.number_of_episodes || 0} Episodes)
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {series.name}
              </h1>

              {/* Genres */}
              {Boolean(series.genres?.length) && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {series.genres?.map((g) => (
                    <span
                      key={g.id}
                      className="text-xs bg-gray-900/80 border border-gray-700 text-gray-300 px-2.5 py-1 rounded-lg"
                    >
                      {g.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Overview, Seasons & Cast */}
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-3 bg-gray-900/40 p-6 rounded-2xl border border-gray-800">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Tv className="w-5 h-5 text-cyan-400" /> Overview & Synopsis
              </h2>
              <DownloadOfflineButton
                item={{
                  id: series.id,
                  media_type: 'tv',
                  title: series.name || 'TV Series',
                  poster_path: series.poster_path,
                  vote_average: series.vote_average,
                  release_date: series.first_air_date,
                }}
              />
            </div>
            <p className="text-sm text-gray-300 leading-relaxed font-normal">{series.overview}</p>

            <div className="pt-4 border-t border-gray-800/80 flex flex-wrap gap-6 text-xs text-gray-400">
              <div>
                <span className="block text-gray-500 font-semibold uppercase text-[10px]">Creator / Writer</span>
                <span className="text-white font-medium text-sm">{creator}</span>
              </div>
            </div>
          </section>

          {/* Seasons & Episodes Guide Player */}
          {Boolean(series.seasons?.length) && (
            <EpisodeGuide seriesTitle={series.name || 'Series'} seasons={series.seasons || []} />
          )}

          {/* Cast Members */}
          {Boolean(series.cast?.length) && (
            <section className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-cyan-400" /> Series Cast
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {series.cast?.slice(0, 8).map((actor) => (
                  <div key={actor.id} className="bg-gray-900 p-3 rounded-xl border border-gray-800 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-800 overflow-hidden shrink-0 relative">
                      {actor.profile_path ? (
                        <Image src={getImageUrl(actor.profile_path)} alt={actor.name} fill className="object-cover" unoptimized />
                      ) : (
                        <User className="w-6 h-6 text-gray-500 m-auto mt-2" />
                      )}
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="text-xs font-semibold text-white line-clamp-1">{actor.name}</h4>
                      <p className="text-[10px] text-gray-400 line-clamp-1">{actor.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Trailer Embed */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Play className="w-5 h-5 text-red-500 fill-red-500" /> Official Series Trailer
            </h2>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-gray-800">
              <iframe
                src={series.trailers?.[0]?.key ? `https://www.youtube-nocookie.com/embed/${series.trailers[0].key}?autoplay=0` : `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent((series.name || '') + ' tv show trailer')}`}
                title={`${series.name} Trailer`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        </div>

        {/* Right Sidebar: Legal Notice & Similar */}
        <div className="space-y-6">
          <AdBanner placement="sidebar" />

          <div className="bg-gray-900/60 border border-gray-800 p-5 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Information & Discovery
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              OGI is an independent entertainment metadata discovery platform. OGI does not host, stream, or distribute video content.
            </p>
          </div>

          {Boolean(series.similar?.length) && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Similar Series</h3>
              <div className="grid grid-cols-2 gap-3">
                {series.similar?.slice(0, 4).map((item) => (
                  <MediaCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
