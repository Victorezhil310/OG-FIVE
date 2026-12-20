import { getApiConfig } from './db';
import { MediaItem, MediaDetails, Genre, MediaType } from './types';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_W500 = 'https://image.tmdb.org/t/p/w500';
export const TMDB_IMAGE_BASE_ORIGINAL = 'https://image.tmdb.org/t/p/original';

export function getImageUrl(path: string | null, size: 'w500' | 'original' = 'w500'): string {
  if (!path) {
    return 'https://via.placeholder.com/500x750/12141d/ffffff?text=OGI+No+Poster';
  }
  if (path.startsWith('http')) return path;
  const base = size === 'original' ? TMDB_IMAGE_BASE_ORIGINAL : TMDB_IMAGE_BASE_W500;
  return `${base}${path}`;
}

// Curated high quality fallback metadata for initial setup or when TMDB API is offline
export const FALLBACK_MOVIES: MediaItem[] = [
  {
    id: 550,
    title: 'Fight Club',
    media_type: 'movie',
    overview: 'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.',
    poster_path: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
    backdrop_path: '/hZkgoQY85WAgW2sD3b23hBKGhR.jpg',
    vote_average: 8.4,
    vote_count: 27000,
    release_date: '1999-10-15',
    genre_ids: [18, 53],
    runtime: 139,
  },
  {
    id: 157336,
    title: 'Interstellar',
    media_type: 'movie',
    overview: 'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.',
    poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop_path: '/xJHokMbljvjADYdit5fKSuVftW.jpg',
    vote_average: 8.4,
    vote_count: 34000,
    release_date: '2014-11-05',
    genre_ids: [12, 18, 878],
    runtime: 169,
  },
  {
    id: 27205,
    title: 'Inception',
    media_type: 'movie',
    overview: 'Cobb, a skilled thief who steals corporate secrets from targets while they sleep, is offered a chance to regain his old life.',
    poster_path: '/oYuLE1h2CVCdIQ23fGB9oD9pBx.jpg',
    backdrop_path: '/8ZTVqvKDQ8emSGUEMjsS4yHAiKQ.jpg',
    vote_average: 8.3,
    vote_count: 36000,
    release_date: '2010-07-15',
    genre_ids: [28, 878, 12],
    runtime: 148,
  },
  {
    id: 155,
    title: 'The Dark Knight',
    media_type: 'movie',
    overview: 'Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and District Attorney Harvey Dent.',
    poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop_path: '/nMK2819Ty me5.jpg',
    vote_average: 8.5,
    vote_count: 32000,
    release_date: '2008-07-18',
    genre_ids: [18, 28, 80],
    runtime: 152,
  },
  {
    id: 872585,
    title: 'Oppenheimer',
    media_type: 'movie',
    overview: 'The story of J. Robert Oppenheimer’s role in the development of the atomic bomb during World War II.',
    poster_path: '/8Gxv8gSFCU0XGDykEGvF8Z1hTf.jpg',
    backdrop_path: '/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    vote_average: 8.1,
    vote_count: 8500,
    release_date: '2023-07-19',
    genre_ids: [18, 36],
    runtime: 180,
  },
  {
    id: 693134,
    title: 'Dune: Part Two',
    media_type: 'movie',
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    poster_path: '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop_path: '/xOMo8BRK7PfcJv9JCnx7s52SuTx.jpg',
    vote_average: 8.2,
    vote_count: 5200,
    release_date: '2024-02-27',
    genre_ids: [878, 12],
    runtime: 166,
  },
];

export const FALLBACK_TV: MediaItem[] = [
  {
    id: 1396,
    name: 'Breaking Bad',
    media_type: 'tv',
    overview: 'Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and decides to team up with a former student to manufacture methamphetamine.',
    poster_path: '/ztkUQFLAc2v2wHioo2Xp6B2p0G.jpg',
    backdrop_path: '/tsRy63MuZvKCqEUd255CFA38yKG.jpg',
    vote_average: 8.9,
    vote_count: 14000,
    first_air_date: '2008-01-20',
    genre_ids: [18, 80],
    number_of_seasons: 5,
    number_of_episodes: 62,
  },
  {
    id: 66732,
    name: 'Stranger Things',
    media_type: 'tv',
    overview: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    poster_path: '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    backdrop_path: '/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    vote_average: 8.6,
    vote_count: 17000,
    first_air_date: '2016-07-15',
    genre_ids: [10765, 18, 9648],
    number_of_seasons: 4,
    number_of_episodes: 34,
  },
  {
    id: 100088,
    name: 'The Last of Us',
    media_type: 'tv',
    overview: 'Twenty years after modern civilization has been destroyed, Joel, a hardened survivor, is hired to smuggle Ellie out of an oppressive quarantine zone.',
    poster_path: '/uKvVjHNqB5VmjuAwe2LwYoSWQIy.jpg',
    backdrop_path: '/uDGyHGf2u2zD1sW9qWz2f.jpg',
    vote_average: 8.6,
    vote_count: 4800,
    first_air_date: '2023-01-15',
    genre_ids: [18, 10759, 10765],
    number_of_seasons: 1,
    number_of_episodes: 9,
  },
  {
    id: 1399,
    name: 'Game of Thrones',
    media_type: 'tv',
    overview: 'Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war.',
    poster_path: '/1XS1oqL89v2GPyMYwCGPpj0W9Yn.jpg',
    backdrop_path: '/2OMB0ynKly8enMJWI2Dy9I4vTGo.jpg',
    vote_average: 8.4,
    vote_count: 23000,
    first_air_date: '2011-04-17',
    genre_ids: [10765, 18, 10759],
    number_of_seasons: 8,
    number_of_episodes: 73,
  },
];

export async function fetchFromTmdb<T>(endpoint: string, params: Record<string, string> = {}): Promise<T | null> {
  const config = getApiConfig();
  const apiKey = config.tmdbApiKey || process.env.TMDB_API_KEY || '73beeed6a786560d443dca4430d0105c';
  const readToken = config.tmdbReadToken || process.env.TMDB_READ_TOKEN;

  try {
    const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
    // Always append api_key as primary parameter
    if (apiKey) url.searchParams.append('api_key', apiKey);

    const headers: Record<string, string> = {
      'accept': 'application/json',
      'User-Agent': 'OG-FIVE-Platform/1.0',
    };

    if (readToken) {
      headers['Authorization'] = `Bearer ${readToken}`;
    }

    if (!params.language) {
      url.searchParams.append('language', 'en-US');
    }

    Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, v));

    let res = await fetch(url.toString(), {
      headers,
      next: { revalidate: 3600 },
    });

    if (!res.ok && readToken) {
      // Automatic fallback without Bearer token if Bearer header returned error
      const fallbackUrl = new URL(`${TMDB_BASE_URL}${endpoint}`);
      if (apiKey) fallbackUrl.searchParams.append('api_key', apiKey);
      if (!params.language) fallbackUrl.searchParams.append('language', 'en-US');
      Object.entries(params).forEach(([k, v]) => fallbackUrl.searchParams.append(k, v));

      res = await fetch(fallbackUrl.toString(), {
        headers: { 'accept': 'application/json', 'User-Agent': 'OG-FIVE-Platform/1.0' },
        next: { revalidate: 3600 },
      });
    }

    if (!res.ok) {
      return null;
    }

    return await res.json();
  } catch (err) {
    return null;
  }
}

export async function testTmdbConnection(apiKey: string, readToken?: string): Promise<{ success: boolean; message: string; statusCode: number }> {
  try {
    // Test 1: Test with Bearer Read Token if provided
    if (readToken) {
      const resToken = await fetch(`${TMDB_BASE_URL}/authentication`, {
        headers: {
          'accept': 'application/json',
          'Authorization': `Bearer ${readToken}`,
          'User-Agent': 'OG-FIVE-Platform/1.0',
        },
      });
      if (resToken.ok) {
        return { success: true, message: 'TMDB Bearer Read Token Connected & Authenticated Successfully!', statusCode: resToken.status };
      }
    }

    // Test 2: Test with API Key
    const resKey = await fetch(`${TMDB_BASE_URL}/authentication?api_key=${apiKey}`, {
      headers: { 'accept': 'application/json', 'User-Agent': 'OG-FIVE-Platform/1.0' },
    });
    const dataKey = await resKey.json();

    if (resKey.ok && dataKey.success) {
      return { success: true, message: 'TMDB API Key Connected & Authenticated Successfully!', statusCode: resKey.status };
    }

    // Test 3: Test configuration endpoint fallback
    const resConfig = await fetch(`${TMDB_BASE_URL}/configuration?api_key=${apiKey}`);
    if (resConfig.ok) {
      return { success: true, message: 'TMDB API Configuration Valid & Operational!', statusCode: resConfig.status };
    }

    return {
      success: false,
      message: dataKey.status_message || `TMDB API returned HTTP Status ${resKey.status}. Please check key permissions.`,
      statusCode: resKey.status,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err?.message || 'Network error connecting to TMDB API server.',
      statusCode: 500,
    };
  }
}

export async function getTrending(type: 'all' | 'movie' | 'tv' = 'all', page = 1): Promise<MediaItem[]> {
  const data = await fetchFromTmdb<{ results: MediaItem[] }>(`/trending/${type}/day`, { page: String(page) });
  if (data?.results?.length) {
    return data.results.map((item) => ({
      ...item,
      media_type: item.media_type || (type === 'all' ? (item.title ? 'movie' : 'tv') : type),
    }));
  }
  return type === 'tv' ? FALLBACK_TV : FALLBACK_MOVIES;
}

export async function getPopularMovies(page = 1): Promise<MediaItem[]> {
  const data = await fetchFromTmdb<{ results: MediaItem[] }>('/movie/popular', { page: String(page) });
  if (data?.results?.length) {
    return data.results.map((i) => ({ ...i, media_type: 'movie' }));
  }
  return FALLBACK_MOVIES;
}

export async function getTopRatedMovies(page = 1): Promise<MediaItem[]> {
  const data = await fetchFromTmdb<{ results: MediaItem[] }>('/movie/top_rated', { page: String(page) });
  if (data?.results?.length) {
    return data.results.map((i) => ({ ...i, media_type: 'movie' }));
  }
  return FALLBACK_MOVIES;
}

export async function getUpcomingMovies(page = 1): Promise<MediaItem[]> {
  const data = await fetchFromTmdb<{ results: MediaItem[] }>('/movie/upcoming', { page: String(page) });
  if (data?.results?.length) {
    return data.results.map((i) => ({ ...i, media_type: 'movie' }));
  }
  return FALLBACK_MOVIES;
}

export async function getNowPlayingMovies(page = 1): Promise<MediaItem[]> {
  const data = await fetchFromTmdb<{ results: MediaItem[] }>('/movie/now_playing', { page: String(page) });
  if (data?.results?.length) {
    return data.results.map((i) => ({ ...i, media_type: 'movie' }));
  }
  return FALLBACK_MOVIES;
}

export async function getPopularTV(page = 1): Promise<MediaItem[]> {
  const data = await fetchFromTmdb<{ results: MediaItem[] }>('/tv/popular', { page: String(page) });
  if (data?.results?.length) {
    return data.results.map((i) => ({ ...i, media_type: 'tv' }));
  }
  return FALLBACK_TV;
}

export async function getTopRatedTV(page = 1): Promise<MediaItem[]> {
  const data = await fetchFromTmdb<{ results: MediaItem[] }>('/tv/top_rated', { page: String(page) });
  if (data?.results?.length) {
    return data.results.map((i) => ({ ...i, media_type: 'tv' }));
  }
  return FALLBACK_TV;
}

export async function getAiringTodayTV(page = 1): Promise<MediaItem[]> {
  const data = await fetchFromTmdb<{ results: MediaItem[] }>('/tv/airing_today', { page: String(page) });
  if (data?.results?.length) {
    return data.results.map((i) => ({ ...i, media_type: 'tv' }));
  }
  return FALLBACK_TV;
}

export async function getMovieDetails(id: number): Promise<MediaDetails | null> {
  const data = await fetchFromTmdb<any>(`/movie/${id}`, {
    append_to_response: 'credits,videos,similar,recommendations',
  });

  if (data) {
    return {
      ...data,
      media_type: 'movie',
      cast: data.credits?.cast?.slice(0, 10),
      crew: data.credits?.crew?.slice(0, 5),
      trailers: data.videos?.results?.filter((v: any) => v.site === 'YouTube'),
      similar: data.similar?.results?.map((i: any) => ({ ...i, media_type: 'movie' })),
      recommendations: data.recommendations?.results?.map((i: any) => ({ ...i, media_type: 'movie' })),
    };
  }

  const found = FALLBACK_MOVIES.find((m) => m.id === Number(id)) || FALLBACK_MOVIES[0];
  return {
    ...found,
    cast: [
      { id: 1, name: 'Leonardo DiCaprio', character: 'Dom Cobb', profile_path: null },
      { id: 2, name: 'Joseph Gordon-Levitt', character: 'Arthur', profile_path: null },
      { id: 3, name: 'Elliot Page', character: 'Ariadne', profile_path: null },
      { id: 4, name: 'Tom Hardy', character: 'Eames', profile_path: null },
    ],
    crew: [{ id: 5, name: 'Christopher Nolan', job: 'Director', department: 'Directing', profile_path: null }],
    trailers: [{ id: 't1', key: 'YoHD9XEInc0', name: 'Official Trailer', site: 'YouTube', type: 'Trailer' }],
    similar: FALLBACK_MOVIES.filter((m) => m.id !== found.id),
  };
}

export async function getTVDetails(id: number): Promise<MediaDetails | null> {
  const data = await fetchFromTmdb<any>(`/tv/${id}`, {
    append_to_response: 'credits,videos,similar,recommendations',
  });

  if (data) {
    return {
      ...data,
      media_type: 'tv',
      cast: data.credits?.cast?.slice(0, 10),
      crew: data.credits?.crew?.slice(0, 5),
      trailers: data.videos?.results?.filter((v: any) => v.site === 'YouTube'),
      similar: data.similar?.results?.map((i: any) => ({ ...i, media_type: 'tv' })),
      recommendations: data.recommendations?.results?.map((i: any) => ({ ...i, media_type: 'tv' })),
    };
  }

  const found = FALLBACK_TV.find((t) => t.id === Number(id)) || FALLBACK_TV[0];
  return {
    ...found,
    cast: [
      { id: 10, name: 'Bryan Cranston', character: 'Walter White', profile_path: null },
      { id: 11, name: 'Aaron Paul', character: 'Jesse Pinkman', profile_path: null },
      { id: 12, name: 'Anna Gunn', character: 'Skyler White', profile_path: null },
    ],
    crew: [{ id: 13, name: 'Vince Gilligan', job: 'Creator', department: 'Writing', profile_path: null }],
    seasons: [
      { id: 1, name: 'Season 1', overview: 'Walter White begins his descent into the criminal underworld.', season_number: 1, episode_count: 7, poster_path: found.poster_path },
      { id: 2, name: 'Season 2', overview: 'Walt and Jesse expand their operation.', season_number: 2, episode_count: 13, poster_path: found.poster_path },
    ],
    trailers: [{ id: 't2', key: 'HhesaQXLuRY', name: 'Official Trailer', site: 'YouTube', type: 'Trailer' }],
    similar: FALLBACK_TV.filter((t) => t.id !== found.id),
  };
}

export async function searchMedia(query: string, type: 'all' | 'movie' | 'tv' = 'all', page = 1): Promise<MediaItem[]> {
  if (!query) return [];
  const endpoint = type === 'all' ? '/search/multi' : `/search/${type}`;
  const data = await fetchFromTmdb<{ results: MediaItem[] }>(endpoint, { query, page: String(page) });

  if (data?.results?.length) {
    return data.results
      .filter((i: any) => i.media_type !== 'person')
      .map((i) => ({
        ...i,
        media_type: i.media_type || (type === 'all' ? (i.title ? 'movie' : 'tv') : type),
      }));
  }

  const q = query.toLowerCase();
  const allFallback = [...FALLBACK_MOVIES, ...FALLBACK_TV];
  return allFallback.filter(
    (i) => (i.title || i.name || '').toLowerCase().includes(q) || i.overview.toLowerCase().includes(q)
  );
}

export async function getGenres(type: MediaType = 'movie'): Promise<Genre[]> {
  const data = await fetchFromTmdb<{ genres: Genre[] }>(`/genre/${type}/list`);
  if (data?.genres) return data.genres;
  return [
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 18, name: 'Drama' },
    { id: 878, name: 'Sci-Fi' },
    { id: 53, name: 'Thriller' },
  ];
}
