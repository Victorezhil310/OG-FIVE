import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/lib/store';
import Navbar from '@/components/Navbar';
import MobileNav from '@/components/MobileNav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://og-five-five.vercel.app'),
  title: 'OG FIVE - Premium Movies & TV Series Discovery Platform',
  description: 'OG FIVE is an independent entertainment discovery platform for movies, TV series, ratings, cast, and trailers.',
  keywords: ['og five', 'movies', 'tv series', 'entertainment discovery', 'trailers', 'tmdb', 'tvmaze', 'com.ogfive.entertainment'],
  openGraph: {
    title: 'OG FIVE - Premium Movies & TV Series Discovery Platform',
    description: 'Explore trending movies, top-rated TV series, cast information, and official trailers on OG FIVE.',
    url: 'https://og-five-five.vercel.app/',
    siteName: 'OG FIVE Platform',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground antialiased min-h-screen flex flex-col selection:bg-red-600 selection:text-white">
        <StoreProvider>
          <Navbar />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          <Footer />
          <MobileNav />
        </StoreProvider>
      </body>
    </html>
  );
}
