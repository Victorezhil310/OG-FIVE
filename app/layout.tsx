import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/lib/store';
import Navbar from '@/components/Navbar';
import MobileNav from '@/components/MobileNav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://og-five-five.vercel.app'),
  title: 'OG — Premium OTT Streaming & Entertainment Platform',
  description: 'OG is a premium OTT movie and TV series streaming platform featuring licensed streaming, adaptive video playback, and ad-free subscriptions.',
  keywords: ['og', 'ott platform', 'movies', 'tv series', 'streaming', 'hls player', 'tmdb', 'tvmaze', 'com.og.entertainment'],
  openGraph: {
    title: 'OG — Premium OTT Streaming & Entertainment Platform',
    description: 'Watch movies, complete TV series episodes, trailers, and continue watching across all devices on OG.',
    url: 'https://og-five-five.vercel.app/',
    siteName: 'OG Platform',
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
