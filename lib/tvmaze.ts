import { MediaItem, MediaDetails } from './types';

const TVMAZE_BASE_URL = 'https://api.tvmaze.com';

export interface TvmazeShow {
  id: number;
  url: string;
  name: string;
  type: string;
  language: string;
  genres: string[];
  status: string;
  runtime: number;
  premiered: string;
  officialSite: string;
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
  summary: string;
  _embedded?: {
    episodes?: Array<{
      id: number;
      name: string;
      season: number;
      number: number;
      airdate: string;
      runtime: number;
      image: { medium: string; original: string } | null;
      summary: string;
      rating: { average: number | null };
    }>;
    cast?: Array<{
      person: { id: number; name: string; image: { medium: string } | null };
      character: { name: string };
    }>;
  };
}

export function formatTvmazeShowToMediaItem(show: TvmazeShow): MediaItem {
  return {
    id: show.id + 9000000, // Prefix to avoid TMDB ID collisions
    name: show.name,
    media_type: 'tv',
    overview: (show.summary || '').replace(/<[^>]*>?/gm, ''), // Strip HTML tags
    poster_path: show.image?.medium || show.image?.original || null,
    backdrop_path: show.image?.original || show.image?.medium || null,
    vote_average: show.rating?.average || 7.5,
    vote_count: 500,
    first_air_date: show.premiered || '',
    runtime: show.runtime || 45,
    status: show.status,
  };
}

export async function fetchFromTvmaze<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${TVMAZE_BASE_URL}${endpoint}`, {
      headers: {
        'accept': 'application/json',
        'User-Agent': 'OG-FIVE-Platform/1.0',
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    return await res.json();
  } catch (err) {
    return null;
  }
}

export async function testTvmazeConnection(): Promise<{ success: boolean; message: string; statusCode: number }> {
  try {
    const res = await fetch(`${TVMAZE_BASE_URL}/shows/1`, {
      headers: { 'accept': 'application/json', 'User-Agent': 'OG-FIVE-Platform/1.0' },
    });
    if (res.ok) {
      return { success: true, message: 'TVmaze Public API Connected & Responding (HTTP 200 OK)!', statusCode: res.status };
    }
    return { success: false, message: `TVmaze API returned HTTP Status ${res.status}`, statusCode: res.status };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error reaching TVmaze servers', statusCode: 500 };
  }
}

export async function getPopularTvmazeShows(page = 0): Promise<MediaItem[]> {
  const shows = await fetchFromTvmaze<TvmazeShow[]>(`/shows?page=${page}`);
  if (shows?.length) {
    return shows.slice(0, 20).map(formatTvmazeShowToMediaItem);
  }
  return [];
}

export async function searchTvmazeShows(query: string): Promise<MediaItem[]> {
  if (!query) return [];
  const results = await fetchFromTvmaze<Array<{ show: TvmazeShow }>>(`/search/shows?q=${encodeURIComponent(query)}`);
  if (results?.length) {
    return results.map((r) => formatTvmazeShowToMediaItem(r.show));
  }
  return [];
}

export async function getTvmazeShowDetails(id: number): Promise<MediaDetails | null> {
  // If prefix was added, subtract 9000000
  const realId = id > 9000000 ? id - 9000000 : id;
  const show = await fetchFromTvmaze<TvmazeShow>(`/shows/${realId}?embed[]=episodes&embed[]=cast`);

  if (!show) return null;

  const mediaItem = formatTvmazeShowToMediaItem(show);

  const cast = show._embedded?.cast?.slice(0, 10).map((c, i) => ({
    id: c.person.id,
    name: c.person.name,
    character: c.character?.name || 'Cast',
    profile_path: c.person.image?.medium || null,
  }));

  const episodes = show._embedded?.episodes?.map((e) => ({
    id: e.id,
    name: e.name,
    overview: (e.summary || '').replace(/<[^>]*>?/gm, ''),
    episode_number: e.number,
    season_number: e.season,
    air_date: e.airdate,
    still_path: e.image?.medium || null,
    vote_average: e.rating?.average || 8.0,
  }));

  return {
    ...mediaItem,
    cast,
    seasons: [
      {
        id: 1,
        name: 'All Seasons',
        overview: `${episodes?.length || 0} episodes available via TVmaze`,
        season_number: 1,
        episode_count: episodes?.length || 10,
        poster_path: show.image?.medium || null,
        episodes,
      },
    ],
  };
}
