'use client';

import React, { useState } from 'react';
import { VideoAsset } from '@/lib/types';
import { Film, Upload, Play, CheckCircle2, Trash2, Edit3, Plus, ShieldCheck } from 'lucide-react';
import OttVideoPlayer from '@/components/OttVideoPlayer';

export default function AdminVideoCmsPage() {
  const [videoAssets, setVideoAssets] = useState<VideoAsset[]>([
    {
      id: 'asset-1',
      title: 'Inception — HD Stream',
      hlsUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      mp4Url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      durationSeconds: 8880,
      qualityResolutions: [{ label: '1080p Full HD', url: '' }, { label: '720p HD', url: '' }],
    },
    {
      id: 'asset-2',
      title: 'Breaking Bad — S1E1 Stream',
      hlsUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      mp4Url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      durationSeconds: 3480,
    },
  ]);

  const [title, setTitle] = useState('');
  const [streamUrl, setStreamUrl] = useState('');
  const [durationSecs, setDurationSecs] = useState('7200');
  const [mediaType, setMediaType] = useState<'movie' | 'tv'>('movie');
  const [previewingAsset, setPreviewingAsset] = useState<VideoAsset | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddVideoAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !streamUrl) return;

    const newAsset: VideoAsset = {
      id: `asset-${Date.now()}`,
      title: title.trim(),
      hlsUrl: streamUrl.trim(),
      mp4Url: streamUrl.trim(),
      durationSeconds: Number(durationSecs) || 7200,
    };

    setVideoAssets([newAsset, ...videoAssets]);
    setTitle('');
    setStreamUrl('');
    setSuccessMsg(`Video asset "${newAsset.title}" uploaded & registered successfully!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleDeleteAsset = (id: string) => {
    setVideoAssets(videoAssets.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Film className="w-5 h-5 text-red-500" /> OTT Video Upload & CMS Manager
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Upload and manage authorized HLS video streams (.m3u8), MP4 files, subtitles, and episode orders.
            </p>
          </div>

          <span className="text-xs font-bold text-red-400 bg-red-950 border border-red-800 px-3 py-1 rounded-full">
            {videoAssets.length} Video Assets Registered
          </span>
        </div>

        {successMsg && (
          <div className="bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 p-3 rounded-xl text-xs flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {successMsg}
          </div>
        )}

        {/* Video Asset Upload Form */}
        <form onSubmit={handleAddVideoAsset} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Title / Label</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Inception 1080p Master Stream"
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Authorized HLS (.m3u8) / MP4 Stream URL
              </label>
              <input
                type="url"
                required
                value={streamUrl}
                onChange={(e) => setStreamUrl(e.target.value)}
                placeholder="https://stream.provider.com/video.m3u8"
                className="w-full bg-gray-950 text-white font-mono text-xs p-3 rounded-xl border border-gray-800 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Format Type</label>
              <select
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value as any)}
                className="w-full bg-gray-950 text-white text-xs p-3 rounded-xl border border-gray-800 focus:outline-none"
              >
                <option value="movie">Movie Feature Film</option>
                <option value="tv">TV Series Episode</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3 rounded-xl transition-all shadow flex items-center justify-center gap-2"
          >
            <Upload className="w-4 h-4" /> Register & Publish Video Asset
          </button>
        </form>
      </div>

      {/* Registered Video Assets List */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white">Registered Stream Assets ({videoAssets.length})</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-950 text-gray-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="p-3">Asset Title</th>
                <th className="p-3">Stream Source</th>
                <th className="p-3">Duration</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {videoAssets.map((asset) => (
                <tr key={asset.id} className="hover:bg-gray-800/40 transition-colors">
                  <td className="p-3 font-bold text-white">{asset.title}</td>
                  <td className="p-3 font-mono text-gray-400 text-[11px] truncate max-w-xs">{asset.hlsUrl}</td>
                  <td className="p-3 text-gray-300">{Math.floor(asset.durationSeconds / 60)} min</td>
                  <td className="p-3 text-right flex items-center justify-end gap-2">
                    <button
                      onClick={() => setPreviewingAsset(asset)}
                      className="bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 font-bold text-[10px] px-3 py-1.5 rounded-lg flex items-center gap-1"
                    >
                      <Play className="w-3 h-3 fill-cyan-300" /> Preview Player
                    </button>
                    <button
                      onClick={() => handleDeleteAsset(asset.id)}
                      className="p-1.5 text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Video Preview Modal */}
      {previewingAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl max-w-4xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="font-bold text-white text-sm">Previewing: {previewingAsset.title}</h3>
              <button
                onClick={() => setPreviewingAsset(null)}
                className="text-gray-400 hover:text-white text-sm font-bold"
              >
                Close Preview &times;
              </button>
            </div>

            <OttVideoPlayer
              title={previewingAsset.title}
              mediaId={100}
              mediaType="movie"
              videoAsset={previewingAsset}
            />
          </div>
        </div>
      )}
    </div>
  );
}
