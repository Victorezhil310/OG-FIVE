'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Download, Check, RefreshCw, Lock, User, X } from 'lucide-react';
import { useStore } from '@/lib/store';
import { MediaType } from '@/lib/types';

interface DownloadOfflineButtonProps {
  item: {
    id: number;
    media_type: MediaType;
    title: string;
    poster_path: string | null;
    vote_average: number;
    release_date?: string;
  };
}

export default function DownloadOfflineButton({ item }: DownloadOfflineButtonProps) {
  const { user, saveOfflineDownload, isDownloadedOffline, removeOfflineDownload } = useStore();
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const downloaded = isDownloadedOffline(item.id, item.media_type);

  const handleDownloadClick = () => {
    // Require sign-in for offline downloads
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    if (downloaded) {
      removeOfflineDownload(item.id, item.media_type);
      return;
    }

    setDownloading(true);
    setProgress(15);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          setTimeout(() => {
            saveOfflineDownload(item);
            setDownloading(false);
            setProgress(0);
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 250);
  };

  return (
    <>
      <div className="relative inline-block">
        <button
          onClick={handleDownloadClick}
          disabled={downloading}
          className={`flex items-center gap-2 font-bold text-xs px-4 py-2.5 rounded-xl border transition-all ${
            downloaded
              ? 'bg-cyan-950 border-cyan-500 text-cyan-300'
              : downloading
              ? 'bg-gray-800 border-gray-700 text-gray-300'
              : 'bg-gray-900 hover:bg-gray-800 border-gray-700 text-white'
          }`}
          title={downloaded ? 'Downloaded to Device Storage' : 'Download for Offline Viewing (Sign In Required)'}
        >
          {downloading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
              <span>Storing Offline {progress}%</span>
            </>
          ) : downloaded ? (
            <>
              <Check className="w-4 h-4 text-cyan-400" />
              <span>Saved Offline</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Offline</span>
            </>
          )}
        </button>

        {downloading && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800 rounded-b-xl overflow-hidden">
            <div
              className="h-full bg-cyan-500 transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Auth Modal for Guests attempting downloads */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl relative text-center">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 mx-auto flex items-center justify-center text-cyan-400">
              <Lock className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-white">Sign In Required to Download</h3>
              <p className="text-xs text-gray-400">
                Streaming is 100% free for everyone! Sign in or create a free account to unlock offline storage sync for &quot;{item.title}&quot;.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <Link
                href="/login"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3 rounded-xl transition-all shadow flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4" /> Sign In / Create Account
              </Link>
              <button
                onClick={() => setShowAuthModal(false)}
                className="w-full text-xs text-gray-400 hover:text-white py-1"
              >
                Continue Watching Online
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
