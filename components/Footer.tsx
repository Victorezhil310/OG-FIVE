import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Info, Lock, FileText, Mail, Tv } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8 mt-20 mb-14 md:mb-0">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center font-extrabold text-white">
              OG
            </div>
            <span className="text-xl font-black text-white">OG</span>
          </div>
          <p className="text-xs leading-relaxed text-gray-400">
            OG is an independent premium OTT streaming platform designed for movie and television entertainment. Not officially affiliated with or endorsed by third-party streaming services.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Discovery</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/movies" className="hover:text-red-400 transition-colors">Movies</Link></li>
            <li><Link href="/tv" className="hover:text-red-400 transition-colors">TV Series</Link></li>
            <li><Link href="/trending" className="hover:text-red-400 transition-colors">Trending Now</Link></li>
            <li><Link href="/popular" className="hover:text-red-400 transition-colors">Popular Titles</Link></li>
            <li><Link href="/top-rated" className="hover:text-red-400 transition-colors">Top Rated</Link></li>
            <li><Link href="/upcoming" className="hover:text-red-400 transition-colors">Upcoming Releases</Link></li>
          </ul>
        </div>

        {/* Legal & Policy */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal & Information</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/about" className="hover:text-red-400 transition-colors flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" /> About OG
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-red-400 transition-colors flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" /> Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-red-400 transition-colors flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-red-400 transition-colors flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> Contact & Copyright
              </Link>
            </li>
          </ul>
        </div>

        {/* Attribution & Disclaimer */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">API & Metadata</h4>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Metadata provided via TMDB, TVmaze, and TheTVDB APIs. Streaming features operate via licensed and authorized video delivery protocols.
          </p>
          <div className="pt-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="text-[11px] text-gray-400">100% Authorized OTT Platform</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-gray-900 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} OG Platform (Package: com.og.entertainment). All rights reserved.
      </div>
    </footer>
  );
}
