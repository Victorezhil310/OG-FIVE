import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'OG FIVE - Premium Movies & TV Series Discovery',
    short_name: 'OG FIVE',
    description: 'Independent Movies & TV Series Discovery Platform (Package: com.ogfive.app)',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0b0f',
    theme_color: '#e50914',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    // PWA & Android package alignment
    related_applications: [
      {
        platform: 'play',
        url: 'https://play.google.com/store/apps/details?id=com.ogfive.app',
        id: 'com.ogfive.app',
      },
    ],
  };
}
