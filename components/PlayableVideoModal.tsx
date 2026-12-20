'use client';

import React from 'react';
import { X, ShieldCheck, Play } from 'lucide-react';

interface PlayableVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  videoKey?: string;
  searchQuery?: string;
  videoUrl?: string;
}

export default function PlayableVideoModal({
  isOpen,
  onClose,
  title,
  videoKey,
  searchQuery,
  videoUrl,
}: PlayableVideoModalProps) {
  if (!isOpen) return null;

  // Build exact embed src
  let embedSrc = '';
  if (videoUrl) {
    embedSrc = videoUrl;
  } else if (videoKey) {
    embedSrc = `https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&modestbranding=1&rel=0`;
  } else {
    const q = searchQuery || `${title} official trailer`;
    embedSrc = `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent(q)}&autoplay=1`;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl max-w-4xl w-full p-4 sm:p-6 space-y-4 shadow-2xl relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600/20 border border-red-500/40 flex items-center justify-center">
              <Play className="w-4 h-4 text-red-500 fill-red-500" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">{title}</h3>
              <span className="text-[10px] text-gray-400 font-semibold uppercase">Official Video Player</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Container */}
        <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-gray-800 shadow-inner relative">
          {videoUrl ? (
            <video
              src={videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          ) : (
            <iframe
              src={embedSrc}
              title={title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>

        {/* Player Legal Disclaimer */}
        <div className="flex items-center justify-between pt-1 text-[11px] text-gray-400 border-t border-gray-800/80">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Authorized Promotional Stream & Official Trailer Player</span>
          </div>
          <span className="hidden sm:inline text-gray-500">OG FIVE Platform Player</span>
        </div>
      </div>
    </div>
  );
}
