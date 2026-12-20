import React from 'react';
import { Info, ShieldCheck, Film, Tv, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6">
      <div className="border-b border-gray-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center">
            <Info className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">About OGI</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Independent Entertainment Discovery Platform
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-gray-300 leading-relaxed">
        <p className="text-base text-white font-medium">
          OGI is an independent entertainment discovery platform created purely for entertainment and informational purposes.
        </p>

        <p>
          Our goal is to make discovering entertainment simple, enjoyable, and accessible across all devices — including Android smartphones, iPhones, tablets, iPads, Windows, macOS, and Linux computers.
        </p>

        <div className="bg-gray-950 p-5 rounded-xl border border-gray-800 space-y-3">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Platform Disclaimers & Copyright Notice
          </h3>
          <ul className="space-y-2 text-xs text-gray-400 list-disc list-inside">
            <li>OGI is not officially affiliated with, endorsed by, or sponsored by any movie studio, streaming service, celebrity, or third-party entertainment provider.</li>
            <li>OGI does not host, upload, distribute, or provide unauthorized copyrighted movies or episodes.</li>
            <li>Only legally permitted metadata, posters, trailers, and external information links are displayed through authorized APIs (such as TMDB).</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 flex items-center gap-3">
            <Film className="w-8 h-8 text-red-500 shrink-0" />
            <div>
              <h4 className="font-bold text-white text-xs">Movie Discovery</h4>
              <p className="text-[11px] text-gray-400">Trending, top rated, and upcoming theatrical releases.</p>
            </div>
          </div>

          <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 flex items-center gap-3">
            <Tv className="w-8 h-8 text-cyan-400 shrink-0" />
            <div>
              <h4 className="font-bold text-white text-xs">TV Series Catalog</h4>
              <p className="text-[11px] text-gray-400">Seasons, episode guides, and creator metadata.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
