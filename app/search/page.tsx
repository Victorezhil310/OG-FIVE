'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import MediaCard from '@/components/MediaCard';
import AdBanner from '@/components/AdBanner';
import { MediaItem } from '@/lib/types';
import { searchMedia } from '@/lib/tmdb';
import { Search, Filter, RefreshCw } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [mediaType, setMediaType] = useState<'all' | 'movie' | 'tv'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [results, setResults] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
    if (initialQuery) {
      performSearch(initialQuery, mediaType);
    }
  }, [initialQuery]);

  const performSearch = async (searchTerm: string, type: 'all' | 'movie' | 'tv') => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const items = await searchMedia(searchTerm.trim(), type);
      setResults(items);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      performSearch(query.trim(), mediaType);
    }
  };

  const filteredResults = results.filter((item) => {
    if (!selectedYear) return true;
    const date = item.release_date || item.first_air_date || '';
    return date.startsWith(selectedYear);
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-800 pb-6">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Search className="w-6 h-6 text-red-500" /> Search Entertainment Catalog
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          Search by movie title, series name, release year, or genre keywords.
        </p>

        {/* Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="mt-5 flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Type movie or show title (e.g. Inception, Breaking Bad, Oppenheimer)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-gray-900 text-white placeholder-gray-500 text-sm pl-11 pr-4 py-3 rounded-xl border border-gray-800 focus:outline-none focus:border-red-500/50"
            />
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-gray-400" />
          </div>
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors shadow"
          >
            Search
          </button>
        </form>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-gray-900">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-semibold text-gray-400">Type:</span>
            {(['all', 'movie', 'tv'] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setMediaType(t);
                  if (query) performSearch(query, t);
                }}
                className={`text-xs px-3 py-1 rounded-lg font-medium capitalize transition-colors ${
                  mediaType === t
                    ? 'bg-red-600 text-white font-bold'
                    : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-800'
                }`}
              >
                {t === 'all' ? 'All Formats' : t === 'movie' ? 'Movies' : 'TV Shows'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-400">Release Year:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-gray-900 text-white text-xs border border-gray-800 rounded-lg px-3 py-1 focus:outline-none"
            >
              <option value="">All Years</option>
              {Array.from({ length: 30 }, (_, i) => String(2025 - i)).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <AdBanner placement="banner" />

      {/* Results Header */}
      {query && (
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-300">
            Search results for <span className="text-white font-bold">&quot;{query}&quot;</span> ({filteredResults.length} found)
          </h2>
        </div>
      )}

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center text-gray-400 gap-3">
          <RefreshCw className="w-8 h-8 animate-spin text-red-500" />
          <p className="text-sm">Searching TMDB database...</p>
        </div>
      ) : filteredResults.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredResults.map((item) => (
            <MediaCard key={`${item.media_type}-${item.id}`} item={item} />
          ))}
        </div>
      ) : query ? (
        <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-12 text-center max-w-md mx-auto space-y-3">
          <Search className="w-10 h-10 text-gray-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Results Found</h3>
          <p className="text-xs text-gray-400">
            We couldn&apos;t find any titles matching &quot;{query}&quot;. Try adjusting your keywords or filters.
          </p>
        </div>
      ) : (
        <div className="text-center py-16 text-gray-500 text-sm">
          Enter a search term above to explore movies, TV shows, and cast metadata.
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-white py-10">Loading Search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
