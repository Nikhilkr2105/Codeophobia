'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, VolumeX, Volume1, Volume2, Fullscreen, Collapse } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoSrc: string;
  videoTitle?: string;
}

export function VideoModal({
  isOpen,
  onClose,
  videoSrc,
  videoTitle = 'Codeophobia Demo'
}: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.7);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Memoize toggle functions to avoid re-creating them on every render
  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  }, [isMuted]);

  const toggleFullscreen = useCallback(() => {
    if (videoRef.current) {
      if (!isFullscreen) {
        videoRef.current.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
      setIsFullscreen(!isFullscreen);
    }
  }, [isFullscreen]);

  // Handle body scroll lock when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Auto-play when modal opens
  useEffect(() => {
    if (isOpen && videoRef.current) {
      const video = videoRef.current;
      const timer = setTimeout(() => {
        // Set initial volume (video element respects muted attribute)
        video.volume = volume;
        video.muted = isMuted;
        video.play().catch(console.error);
        setIsPlaying(true);
      }, 300);
      return () => {
        clearTimeout(timer);
        // Pause and reset video when closing
        video.pause();
        video.currentTime = 0;
        setIsPlaying(false);
      };
    }
  }, [isOpen, isMuted, volume]);

  // Handle Escape key press and fullscreen change
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
      if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('fullscreenchange', handleFullscreenChange);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [isOpen, onClose, togglePlay, toggleFullscreen, onClose]);

  // Handle click outside to close
  const handleBackdropClick = () => {
    onClose();
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleSeek = (e: React.MouseEvent) => {
    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * duration;

    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={handleBackdropClick}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-4xl mx-4 sm:mx-6 bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.2 }}
              onClick={onClose}
              className="absolute top-4 right-4 z-50 p-2 bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-all shadow-md"
            >
              <X className="w-5 h-5 text-slate-700 dark:text-slate-200" />
            </motion.button>

            {/* Video Container */}
            <div className="relative aspect-video">
              <video
                ref={videoRef}
                src={videoSrc}
                className="w-full h-full object-cover"
                muted={isMuted}
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleVideoEnd}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onContextMenu={(e) => e.preventDefault()}
              />

              {/* Gradient overlays for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Custom Controls Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 sm:p-6">
                {/* Progress Bar */}
                <div
                  className="mb-3 cursor-pointer"
                  onClick={handleSeek}
                >
                  <div className="h-1 bg-white/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white/80 rounded-full transition-all duration-100"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-white/60 mt-1">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3">
                    {/* Play/Pause */}
                    <button
                      onClick={togglePlay}
                      className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
                    >
                      {isPlaying ? (
                        <Pause className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      ) : (
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      )}
                    </button>

                    {/* Mute/Unmute */}
                    <button
                      onClick={toggleMute}
                      className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
                    >
                      {isMuted ? (
                        <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      ) : volume > 0.5 ? (
                        <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      ) : (
                        <Volume1 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      )}
                    </button>

                    {/* Volume Slider */}
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="w-16 sm:w-24 h-1.5 bg-white/30 rounded-full appearance-none cursor-pointer"
                      style={{ background: `linear-gradient(to right, white 0%, white ${volume * 100}%, rgba(255,255,255,0.3) ${volume * 100}%)` }}
                    />

                    {/* Fullscreen */}
                    <button
                      onClick={toggleFullscreen}
                      className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
                    >
                      {isFullscreen ? (
                        <Collapse className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      ) : (
                        <Fullscreen className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      )}
                    </button>
                  </div>

                  {/* Close for mobile */}
                  <button
                    onClick={onClose}
                    className="sm:hidden p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Play Button Overlay for unstarted videos */}
              {!isPlaying && duration === 0 && (
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  onClick={() => {
                    setIsPlaying(true);
                    videoRef.current?.play();
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex flex-col items-center gap-3 p-6 bg-white/20 backdrop-blur-md rounded-full cursor-pointer"
                  >
                    <Play className="w-12 h-12 sm:w-16 sm:h-16 text-white fill-current" />
                    <span className="text-sm text-white/80 font-medium">Click to play</span>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}