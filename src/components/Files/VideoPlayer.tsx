import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Play, Pause, FastForward, Rewind, Maximize, Minimize, Volume2, VolumeX, X, Settings
} from 'lucide-react';
import { FileResource } from '../../types';

interface VideoPlayerProps {
  file: FileResource;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ file }) => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);

  let controlsTimeout: NodeJS.Timeout;

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(controlsTimeout);
    controlsTimeout = setTimeout(() => setShowControls(false), 3000);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      setProgress((video.currentTime / video.duration) * 100);
      setCurrentTime(video.currentTime);
    };
    const setVideoDuration = () => setDuration(video.duration);

    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', setVideoDuration);

    return () => {
      video.removeEventListener('timeupdate', updateProgress);
      video.removeEventListener('loadedmetadata', setVideoDuration);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const seekTime = (Number(e.target.value) / 100) * duration;
      videoRef.current.currentTime = seekTime;
      setProgress(Number(e.target.value));
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const newVolume = Number(e.target.value);
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handlePlaybackRateChange = (rate: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
      setPlaybackRate(rate);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-screen bg-black flex items-center justify-center relative group"
      onMouseMove={handleMouseMove}
    >
      <video
        ref={videoRef}
        src={file.url}
        className="w-full h-full object-contain"
        onClick={togglePlay}
      />

      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: showControls || !isPlaying ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black bg-opacity-40 pointer-events-none"
      />
      
      <button onClick={() => navigate(-1)} className="absolute top-5 right-5 text-white p-2 bg-black/50 rounded-full hover:bg-black/80 transition-colors z-20">
        <X size={24} />
      </button>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: showControls || !isPlaying ? 0 : 20, opacity: showControls || !isPlaying ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 p-5 text-white z-10 space-y-3"
      >
        {/* Seek Bar */}
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          className="w-full h-1 bg-white/30 rounded-full appearance-none cursor-pointer accent-accent-teal"
        />

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => videoRef.current && (videoRef.current.currentTime -= 10)}><Rewind size={20} /></button>
            <button onClick={togglePlay}>{isPlaying ? <Pause size={28} /> : <Play size={28} />}</button>
            <button onClick={() => videoRef.current && (videoRef.current.currentTime += 10)}><FastForward size={20} /></button>
            <div className="flex items-center space-x-2">
              <button onClick={toggleMute}>{isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="w-20 h-1 bg-white/30 rounded-full appearance-none cursor-pointer accent-white"
              />
            </div>
            <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative group/settings">
              <button><Settings size={20} /></button>
              <div className="absolute bottom-full right-0 mb-2 bg-black/80 rounded-lg p-2 hidden group-hover/settings:block">
                {[0.5, 1, 1.5, 2].map(rate => (
                  <button key={rate} onClick={() => handlePlaybackRateChange(rate)} className={`block w-full text-left px-3 py-1 rounded ${playbackRate === rate ? 'bg-accent-teal' : ''}`}>
                    {rate}x
                  </button>
                ))}
              </div>
            </div>
            <button onClick={toggleFullscreen}>{isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
