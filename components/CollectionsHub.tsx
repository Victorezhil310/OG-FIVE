'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Film, Tv, Sparkles, Flame, Shield, ArrowRight } from 'lucide-react';

interface CollectionCategory {
  id: string;
  name: string;
  badge: string;
  gradient: string;
  query: string;
  titles: string[];
}

const COLLECTIONS: CollectionCategory[] = [
  {
    id: 'hbo',
    name: 'HBO Max & Premium Networks',
    badge: 'HBO MAX',
    gradient: 'from-purple-900/60 via-indigo-950 to-gray-950 border-purple-500/40 text-purple-300',
    query: 'HBO',
    titles: ['Game of Thrones', 'House of the Dragon', 'The Last of Us', 'Chernobyl', 'Succession', 'Euphoria'],
  },
  {
    id: 'marvel',
    name: 'Marvel Cinematic Universe',
    badge: 'MCU',
    gradient: 'from-red-950/80 via-red-900/40 to-gray-950 border-red-500/40 text-red-400',
    query: 'Marvel',
    titles: ['Avengers: Endgame', 'Spider-Man: No Way Home', 'Iron Man', 'Loki', 'WandaVision', 'Thor: Ragnarok'],
  },
  {
    id: 'netflix',
    name: 'Netflix Originals & Hits',
    badge: 'NETFLIX',
    gradient: 'from-rose-950/80 via-gray-900 to-gray-950 border-rose-600/40 text-rose-400',
    query: 'Stranger Things',
    titles: ['Stranger Things', 'Wednesday', 'Squid Game', 'The Witcher', 'Dark', 'Money Heist'],
  },
  {
    id: 'disney',
    name: 'Disney+ & Star Wars Galaxy',
    badge: 'DISNEY+',
    gradient: 'from-cyan-950/80 via-blue-950 to-gray-950 border-cyan-500/40 text-cyan-300',
    query: 'Star Wars',
    titles: ['The Mandalorian', 'Andor', 'Ahsoka', 'Loki', 'Obi-Wan Kenobi', 'Pixar Hits'],
  },
  {
    id: 'anime',
    name: 'Anime Masterpieces',
    badge: 'ANIME',
    gradient: 'from-amber-950/80 via-orange-950 to-gray-950 border-amber-500/40 text-amber-300',
    query: 'Anime',
    titles: ['Attack on Titan', 'Demon Slayer', 'Jujutsu Kaisen', 'Death Note', 'One Piece', 'Naruto'],
  },
  {
    id: 'scifi',
    name: 'Sci-Fi & Cinema Classics',
    badge: 'CINEMA',
    gradient: 'from-emerald-950/80 via-gray-900 to-gray-950 border-emerald-500/40 text-emerald-300',
    query: 'Inception',
    titles: ['Interstellar', 'Inception', 'Dune: Part Two', 'Oppenheimer', 'The Dark Knight', 'Matrix'],
  },
];

export default function CollectionsHub() {
  const [activeCollectionId, setActiveCollectionId] = useState('hbo');
  const activeCollection = COLLECTIONS.find((c) => c.id === activeCollectionId) || COLLECTIONS[0];

  return (
    <div className="space-y-6 my-10">
      <div className="flex items-center justify-between border-b border-gray-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" /> Studios, Networks & Collections Hub
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Browse curated franchises from HBO, Marvel, Netflix, Disney+, Anime, and Sci-Fi masterpieces.
          </p>
        </div>
      </div>

      {/* Network Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {COLLECTIONS.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCollectionId(c.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              activeCollectionId === c.id
                ? 'bg-red-600 text-white border-red-500 shadow-lg shadow-red-950/50 scale-105'
                : 'bg-gray-900 text-gray-400 hover:text-white border-gray-800'
            }`}
          >
            {c.badge}
          </button>
        ))}
      </div>

      {/* Active Collection Spotlight Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${activeCollection.gradient} border shadow-2xl space-y-5 transition-all`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-black/60 border border-white/10 shadow">
            {activeCollection.badge} COLLECTION
          </span>
          <Link
            href={`/search?q=${encodeURIComponent(activeCollection.query)}`}
            className="text-xs font-bold text-white hover:underline flex items-center gap-1"
          >
            Explore Collection <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {activeCollection.name}
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 mt-1">
            Top rated feature films, network premieres, and iconic series.
          </p>
        </div>

        {/* Title Badges Grid */}
        <div className="flex flex-wrap gap-2 pt-2">
          {activeCollection.titles.map((title) => (
            <Link
              key={title}
              href={`/search?q=${encodeURIComponent(title)}`}
              className="bg-black/50 hover:bg-red-600/80 text-white text-xs font-semibold px-3.5 py-2 rounded-xl border border-white/10 transition-all hover:scale-105"
            >
              {title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
