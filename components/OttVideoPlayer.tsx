'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  Subtitles,
  SkipForward,
  SkipBack,
  Volume1,
  Sparkles,
  Server,
  ArrowRight,
} from 'lucide-react';
import { VideoAsset, SubtitleTrack, AudioTrack } from '@/lib/types';
import { useStore } from '@/lib/store';

interface OttVideoPlayerProps {
  title: string;
  mediaId: number;
  mediaType: 'movie' | 'tv';
  posterPath?: string | null;
  backdropPath?: string | null;
  videoAsset?: VideoAsset;
  initialPositionSeconds?: number;
  onNextEpisode?: () => void;
  onPrevEpisode?: () => void;
}

export default function OttVideoPlayer({
  title,
  mediaId,
  mediaType,
  posterPath,
  backdropPath,
  videoAsset,
  initialPositionSeconds = 0,
  onNextEpisode,
  onPrevEpisode,
}: OttVideoPlayerProps) {
  const { saveWatchHistory } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(videoAsset?.durationSeconds || 120);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volumeBoost, setVolumeBoost] = useState<100 | 200 | 300 | 500>(100);
  const [selectedQuality, setSelectedQuality] = useState('1080p');
  const [selectedSub, setSelectedSub] = useState('off');
  const [selectedAudio, setSelectedAudio] = useState('original');
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);

  // Sample MP4 sources for seamless fallback playback
  const defaultMp4 = videoAsset?.mp4Url || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  useEffect(() => {
    if (videoRef.current && initialPositionSeconds > 0) {
      videoRef.current.currentTime = initialPositionSeconds;
    }
  }, [initialPositionSeconds]);

  // Save playback progress every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (videoRef.current && isPlaying) {
        const pos = Math.floor(videoRef.current.currentTime);
        const dur = Math.floor(videoRef.current.duration) || duration;
        if (pos > 0) {
          saveWatchHistory({
            mediaId,
            mediaType,
            title,
            posterPath: posterPath || null,
            backdropPath: backdropPath || null,
            lastPositionSeconds: pos,
            durationSeconds: dur,
          });
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, mediaId, mediaType, title, posterPath, backdropPath, duration, saveWatchHistory]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      if (videoRef.current.duration) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const showSkipIntro = videoAsset?.skipIntro && currentTime >= videoAsset.skipIntro.startSeconds && currentTime <= videoAsset.skipIntro.endSeconds;

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-gray-800 shadow-2xl group select-none"
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={defaultMp4}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => {
          setIsPlaying(false);
          if (onNextEpisode) onNextEpisode();
        }}
        onClick={togglePlay}
        className="w-full h-full object-contain cursor-pointer"
      />

      {/* Skip Intro Button */}
      {showSkipIntro && (
        <button
          onClick={() => {
            if (videoRef.current && videoAsset?.skipIntro) {
              videoRef.current.currentTime = videoAsset.skipIntro.endSeconds;
            }
          }}
          className="absolute bottom-20 right-6 z-30 bg-red-600 hover:bg-red-700 text-white font-black text-xs px-5 py-2.5 rounded-xl shadow-2xl border border-red-400 flex items-center gap-2 animate-bounce"
        >
          <SkipForward className="w-4 h-4 fill-white" /> Skip Intro
        </button>
      )}

      {/* Overlay Player Controls (Auto-fades on hover) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-6 pointer-events-none group-hover:pointer-events-auto">
        {/* Top Header Controls */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-extrabold text-base sm:text-lg line-clamp-1">{title}</h3>
            <span className="text-[10px] text-red-500 font-bold uppercase tracking-wider bg-red-950/80 px-2 py-0.5 rounded border border-red-800">
              OG OTT 1080p Stream
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onPrevEpisode && (
              <button
                onClick={onPrevEpisode}
                className="bg-gray-900/80 hover:bg-gray-800 text-white p-2 rounded-xl border border-gray-700 text-xs font-bold flex items-center gap-1"
                title="Previous Episode"
              >
                <SkipBack className="w-4 h-4" /> Prev Ep
              </button>
            )}

            {onNextEpisode && (
              <button
                onClick={onNextEpisode}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow"
                title="Next Episode"
              >
                Next Ep <SkipForward className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Center Big Play/Pause Trigger */}
        <div className="self-center">
          <button
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
          </button>
        </div>

        {/* Bottom Bar Controls */}
        <div className="space-y-3">
          {/* Seek Bar */}
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1.5 bg-gray-700 accent-red-600 rounded-lg cursor-pointer"
            />
            <div className="flex items-center justify-between text-[11px] text-gray-300 font-mono">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Control Buttons Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3">
              <button onClick={togglePlay} className="text-white hover:text-red-400">
                {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
              </button>

              <button
                onClick={() => {
                  if (videoRef.current) videoRef.current.currentTime -= 10;
                }}
                className="text-gray-300 hover:text-white"
                title="Rewind 10s"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  if (videoRef.current) videoRef.current.currentTime += 10;
                }}
                className="text-gray-300 hover:text-white"
                title="Forward 10s"
              >
                <RotateCw className="w-4 h-4" />
              </button>

              {/* Volume Slider */}
              <div className="flex items-center gap-2">
                <button onClick={toggleMute} className="text-gray-300 hover:text-white">
                  {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 h-1 bg-gray-700 accent-red-600 rounded cursor-pointer"
                />
              </div>
            </div>

            {/* Quality, Speed & Fullscreen */}
            <div className="flex items-center gap-3">
              {/* Volume Boost Selector */}
              <div className="flex items-center gap-1 bg-gray-900 px-2 py-1 rounded-lg border border-gray-800 text-[10px]">
                <Sparkles className="w-3 h-3 text-amber-400" />
                {([100, 200, 300, 500] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setVolumeBoost(lvl)}
                    className={`px-1.5 py-0.5 rounded font-bold ${
                      volumeBoost === lvl ? 'bg-amber-500 text-black' : 'text-gray-400'
                    }`}
                  >
                    {lvl}%
                  </button>
                ))}
              </div>

              {/* Speed Dropdown */}
              <select
                value={playbackSpeed}
                onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
                className="bg-gray-900 text-white text-[11px] font-bold border border-gray-800 rounded-lg px-2 py-1 focus:outline-none"
              >
                <option value={0.5}>0.5x</option>
                <option value={1}>1.0x Normal</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2.0x</option>
              </select>

              {/* Fullscreen Toggle */}
              <button onClick={toggleFullscreen} className="text-gray-300 hover:text-white p-1">
                {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
