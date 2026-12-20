import React from 'react';
import Link from 'next/link';
import { getMovieDetails, getTVDetails, getImageUrl } from '@/lib/tmdb';
import EpisodeGuide from '@/components/EpisodeGuide';
import { Star, Play, ArrowLeft, ShieldCheck, Film, Tv } from 'lucide-react';

export const revalidate = 3600;

export default async function DirectPlayPage({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;
  const isMovie = type === 'movie';
  const media = isMovie
    ? await getMovieDetails(Number(id))
    : await getTVDetails(Number(id));

  if (!media) {
    return (
      <div className="py-20 text-center text-gray-400 space-y-4">
        <h2 className="text-xl font-bold text-white">Media Stream Not Found</h2>
        <p className="text-xs">The requested title ID could not be loaded.</p>
        <Link href="/" className="inline-block bg-red-600 text-white text-xs px-4 py-2 rounded-lg font-semibold">
          Return to Home Catalog
        </Link>
      </div>
    );
  }

  const title = media.title || media.name || 'Stream Title';
  const trailerKey = media.trailers?.[0]?.key || 'YoHD9XEInc0';
  const releaseYear = media.release_date || media.first_air_date ? new Date(media.release_date || media.first_air_date || '').getFullYear() : 'N/A';

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <Link
          href={`/${type}/${id}`}
          className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white bg-gray-900 border border-gray-800 px-3.5 py-2 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Details
        </Link>

        <span className="text-xs font-bold text-red-500 uppercase tracking-widest flex items-center gap-1.5 bg-red-950/60 border border-red-800/60 px-3 py-1 rounded-full">
          <Play className="w-3.5 h-3.5 fill-red-500" /> OG FIVE Cinema Player
        </span>
      </div>

      {/* Main Fullscreen Video Player */}
      <div className="space-y-3">
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border-2 border-red-600/30 shadow-2xl relative">
          <iframe
            src={media.trailers?.[0]?.key ? `https://www.youtube-nocookie.com/embed/${media.trailers[0].key}?autoplay=1&modestbranding=1` : `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent(title + ' official trailer')}&autoplay=1`}
            title={`${title} Player`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400 px-2">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Authorized Stream Player
          </div>
          <span>Package: com.ogfive.app</span>
        </div>
      </div>

      {/* Title & Metadata Details */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded bg-red-600 text-white">
              {type}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">{title}</h1>
          </div>

          <div className="flex items-center gap-3">
            {media.vote_average > 0 && (
              <span className="flex items-center gap-1 bg-black/60 px-3 py-1 rounded-full border border-amber-500/30 text-xs font-bold text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {media.vote_average.toFixed(1)} / 10
              </span>
            )}
            <span className="text-xs text-gray-300 font-medium">{releaseYear}</span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">{media.overview}</p>
      </div>

      {/* Episode Guide Player for TV Series */}
      {!isMovie && Boolean(media.seasons?.length) && (
        <EpisodeGuide seriesTitle={title} seasons={media.seasons || []} />
      )}
    </div>
  );
}
