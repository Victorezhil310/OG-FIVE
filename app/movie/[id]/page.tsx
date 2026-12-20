import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { getMovieDetails, getImageUrl } from '@/lib/tmdb';
import { Star, Clock, Calendar, Play, Film, ShieldCheck, User } from 'lucide-react';
import DownloadOfflineButton from '@/components/DownloadOfflineButton';

export const revalidate = 3600;

export default async function MovieDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = await getMovieDetails(Number(id));

  if (!movie) {
    return (
      <div className="py-20 text-center text-gray-400 space-y-4">
        <h2 className="text-xl font-bold text-white">Movie Not Found</h2>
        <p className="text-xs">The requested movie ID could not be loaded from TMDB.</p>
        <Link href="/movies" className="inline-block bg-red-600 text-white text-xs px-4 py-2 rounded-lg font-semibold">
          Back to Movies Catalog
        </Link>
      </div>
    );
  }

  const backdropUrl = getImageUrl(movie.backdrop_path, 'original');
  const posterUrl = getImageUrl(movie.poster_path);
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const director = movie.crew?.find((c) => c.job === 'Director')?.name || 'N/A';
  const trailerKey = movie.trailers?.[0]?.key || 'YoHD9XEInc0';

  return (
    <div className="space-y-10 pb-10">
      {/* Hero Backdrop Header */}
      <div className="relative w-full min-h-[480px] rounded-3xl overflow-hidden border border-gray-800 my-2">
        <Image
          src={backdropUrl}
          alt={movie.title || 'Backdrop'}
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
              <Image src={posterUrl} alt={movie.title || ''} fill className="object-cover" unoptimized />
            </div>

            {/* Movie Info */}
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-red-600 text-white text-xs font-bold px-2.5 py-0.5 rounded uppercase">
                  MOVIE
                </span>
                {movie.vote_average > 0 && (
                  <span className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30 text-xs font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {movie.vote_average.toFixed(1)} / 10
                  </span>
                )}
                <span className="text-gray-300 text-xs flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" /> {releaseYear}
                </span>
                {Boolean(movie.runtime) && (
                  <span className="text-gray-300 text-xs flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-400" /> {movie.runtime} min
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="text-sm italic text-red-400 font-medium">&quot;{movie.tagline}&quot;</p>
              )}

              {/* Genres */}
              {Boolean(movie.genres?.length) && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {movie.genres?.map((g) => (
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
        {/* Left Column: Overview & Cast */}
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-3 bg-gray-900/40 p-6 rounded-2xl border border-gray-800">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Film className="w-5 h-5 text-red-500" /> Overview & Storyline
              </h2>
              <DownloadOfflineButton
                item={{
                  id: movie.id,
                  media_type: 'movie',
                  title: movie.title || 'Movie',
                  poster_path: movie.poster_path,
                  vote_average: movie.vote_average,
                  release_date: movie.release_date,
                }}
              />
            </div>
            <p className="text-sm text-gray-300 leading-relaxed font-normal">{movie.overview}</p>

            <div className="pt-4 border-t border-gray-800/80 flex flex-wrap gap-6 text-xs text-gray-400">
              <div>
                <span className="block text-gray-500 font-semibold uppercase text-[10px]">Director</span>
                <span className="text-white font-medium text-sm">{director}</span>
              </div>
              <div>
                <span className="block text-gray-500 font-semibold uppercase text-[10px]">Status</span>
                <span className="text-white font-medium text-sm">{movie.status || 'Released'}</span>
              </div>
            </div>
          </section>

          {/* Top Cast */}
          {Boolean(movie.cast?.length) && (
            <section className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-cyan-400" /> Top Cast Members
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {movie.cast?.slice(0, 8).map((actor) => (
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
              <Play className="w-5 h-5 text-red-500 fill-red-500" /> Official Trailer
            </h2>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-gray-800">
              <iframe
                src={movie.trailers?.[0]?.key ? `https://www.youtube-nocookie.com/embed/${movie.trailers[0].key}?autoplay=0` : `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent((movie.title || '') + ' official trailer')}`}
                title={`${movie.title} Trailer`}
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

          {/* Information Notice */}
          <div className="bg-gray-900/60 border border-gray-800 p-5 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Information & Discovery
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              OGI is an independent entertainment metadata discovery platform. OGI does not host, stream, or distribute video content.
            </p>
          </div>

          {/* Similar Movies */}
          {Boolean(movie.similar?.length) && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">You May Also Like</h3>
              <div className="grid grid-cols-2 gap-3">
                {movie.similar?.slice(0, 4).map((item) => (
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
