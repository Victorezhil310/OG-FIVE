export type MediaType = 'movie' | 'tv';

export interface Genre {
  id: number;
  name: string;
}

export interface SubtitleTrack {
  id: string;
  lang: string;
  label: string;
  url: string;
}

export interface AudioTrack {
  id: string;
  lang: string;
  label: string;
  url?: string;
}

export interface VideoAsset {
  id: string;
  title: string;
  hlsUrl?: string;
  mp4Url?: string;
  durationSeconds: number;
  qualityResolutions?: Array<{ label: string; url: string }>;
  subtitles?: SubtitleTrack[];
  audioTracks?: AudioTrack[];
  skipIntro?: { startSeconds: number; endSeconds: number };
  skipRecap?: { startSeconds: number; endSeconds: number };
}

export interface WatchHistoryItem {
  id: string;
  userId: string;
  mediaId: number;
  mediaType: MediaType;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  lastPositionSeconds: number;
  durationSeconds: number;
  updatedAt: string;
}

export interface MediaItem {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  media_type: MediaType;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  release_date?: string;
  first_air_date?: string;
  last_air_date?: string;
  genre_ids?: number[];
  genres?: Genre[];
  runtime?: number;
  number_of_seasons?: number;
  number_of_episodes?: number;
  tagline?: string;
  status?: string;
  streamUrl?: string;
  videoAsset?: VideoAsset;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface CrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface VideoTrailer {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export interface Episode {
  id: number;
  name: string;
  overview: string;
  episode_number: number;
  season_number: number;
  air_date: string;
  still_path: string | null;
  vote_average: number;
  runtime?: number;
  streamUrl?: string;
  videoAsset?: VideoAsset;
}

export interface Season {
  id: number;
  name: string;
  overview: string;
  season_number: number;
  episode_count: number;
  poster_path: string | null;
  air_date?: string;
  episodes?: Episode[];
}

export interface MediaDetails extends MediaItem {
  cast?: CastMember[];
  crew?: CrewMember[];
  trailers?: VideoTrailer[];
  similar?: MediaItem[];
  recommendations?: MediaItem[];
  seasons?: Season[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  plan: 'free' | 'premium';
  createdAt: string;
}

export interface WatchlistItem {
  id: number;
  media_type: MediaType;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
  addedAt: string;
}

export interface ApiConfig {
  tmdbApiKey: string;
  tmdbReadToken?: string;
  tvmazeApiKey?: string;
  thetvdbApiKey?: string;
  isConnected: boolean;
  lastTestedAt?: string;
  errorMsg?: string;
}

export interface AppSettings {
  enableAds: boolean;
  adPlacement: 'banner' | 'interstitial' | 'both';
  siteName: string;
  contactEmail: string;
  aboutText: string;
  privacyPolicy: string;
  termsConditions: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  features: string[];
}
