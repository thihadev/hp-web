"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Hls from "hls.js";

export type LivePlayerProps = {
  /** HLS (.m3u8) stream URL */
  src: string;
  /** Optional poster image shown before playback starts */
  poster?: string;
  /** Accessible title for the video player */
  title?: string;
  /** Auto-play stream on mount (defaults to true) */
  autoPlay?: boolean;
};

/**
 * HEY Play themed HLS (.m3u8) livestream player.
 * Includes only live-appropriate controls: Play/Pause, Volume/Mute, and Fullscreen (Zoom In/Out).
 */
export function LivePlayer({
  src,
  poster,
  title = "HEY Play Live TV",
  autoPlay = true,
}: LivePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  const scheduleHideControls = useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setControlsVisible(true);
    hideTimerRef.current = setTimeout(() => {
      const video = videoRef.current;
      if (video && !video.paused) {
        setControlsVisible(false);
      }
    }, 2500);
  }, []);

  const attemptPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
    } catch {
      // Browser autoplay policy may block unmuted playback; fall back to muted autoplay
      if (!video.muted) {
        video.muted = true;
        setIsMuted(true);
        try {
          await video.play();
        } catch {
          setIsBuffering(false);
        }
      } else {
        setIsBuffering(false);
      }
    }
  }, []);

  // Initialize HLS (.m3u8) stream
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    setErrorMessage(null);
    setIsBuffering(true);

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 30,
      });
      hlsRef.current = hls;

      hls.loadSource(src);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (autoPlay) {
          void attemptPlay();
        } else {
          setIsBuffering(false);
        }
      });

      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          hls.startLoad();
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          hls.recoverMediaError();
        } else {
          hls.destroy();
          setIsBuffering(false);
          setErrorMessage("တိုက်ရိုက်ထုတ်လွှင့်မှု ချိတ်ဆက်၍မရပါ။");
        }
      });

      return () => {
        hls.destroy();
        hlsRef.current = null;
      };
    }

    // Native HLS fallback (Safari / iOS)
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      const onLoadedMetadata = () => {
        if (autoPlay) {
          void attemptPlay();
        } else {
          setIsBuffering(false);
        }
      };
      const onError = () => {
        setIsBuffering(false);
        setErrorMessage("တိုက်ရိုက်ထုတ်လွှင့်မှု ချိတ်ဆက်၍မရပါ။");
      };
      video.addEventListener("loadedmetadata", onLoadedMetadata);
      video.addEventListener("error", onError);
      return () => {
        video.removeEventListener("loadedmetadata", onLoadedMetadata);
        video.removeEventListener("error", onError);
      };
    }

    setIsBuffering(false);
    setErrorMessage("သင့် Browser သည် HLS (.m3u8) ကို မပံ့ပိုးပါ။");
  }, [src, autoPlay, attemptPlay, retryToken]);

  // Sync video element events
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => {
      setIsPlaying(true);
      setIsBuffering(false);
      scheduleHideControls();
    };
    const onPause = () => {
      setIsPlaying(false);
      setControlsVisible(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
    const onWaiting = () => setIsBuffering(true);
    const onPlaying = () => {
      setIsPlaying(true);
      setIsBuffering(false);
    };
    const onVolumeChange = () => {
      setVolume(video.volume);
      setIsMuted(video.muted || video.volume === 0);
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("volumechange", onVolumeChange);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("volumechange", onVolumeChange);
    };
  }, [scheduleHideControls]);

  // Sync fullscreen state
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
    scheduleHideControls();
  }, [scheduleHideControls]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 0.7;
    } else {
      video.muted = true;
    }
    scheduleHideControls();
  }, [scheduleHideControls]);

  const handleVolumeChange = useCallback(
    (nextVolume: number) => {
      const video = videoRef.current;
      if (!video) return;
      const clamped = Math.min(1, Math.max(0, nextVolume));
      video.volume = clamped;
      video.muted = clamped === 0;
      scheduleHideControls();
    },
    [scheduleHideControls]
  );

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;
    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen rejection on unsupported environments
    }
    scheduleHideControls();
  }, [scheduleHideControls]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === " " || e.key.toLowerCase() === "k") {
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleMute();
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        handleVolumeChange((videoRef.current?.volume ?? volume) + 0.1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        handleVolumeChange((videoRef.current?.volume ?? volume) - 0.1);
      }
    },
    [togglePlay, toggleMute, toggleFullscreen, handleVolumeChange, volume]
  );

  const volumeIcon =
    isMuted || volume === 0
      ? "ti-volume-off"
      : volume < 0.5
        ? "ti-volume-2"
        : "ti-volume";

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label={title}
      onMouseMove={scheduleHideControls}
      onMouseLeave={() => {
        if (isPlaying) setControlsVisible(false);
      }}
      onKeyDown={handleKeyDown}
      className="group relative aspect-video w-full select-none overflow-hidden rounded-2xl border border-ink/10 bg-[#05050f] shadow-glow focus:outline-none"
    >
      <video
        ref={videoRef}
        poster={poster}
        playsInline
        onClick={togglePlay}
        onDoubleClick={() => void toggleFullscreen()}
        className="h-full w-full cursor-pointer object-contain"
      />

      {/* Buffering Spinner */}
      {isBuffering && !errorMessage && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
          <div className="h-11 w-11 animate-spin rounded-full border-[3px] border-white/20 border-t-[#E91E8C]" />
        </div>
      )}

      {/* Center Play Overlay when paused */}
      {!isPlaying && !isBuffering && !errorMessage && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play livestream"
          className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-[#E91E8C]/90 text-white shadow-xl shadow-[#E91E8C]/35 backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
        >
          <i className="ti ti-player-play-filled ml-0.5 text-2xl" />
        </button>
      )}

      {/* Error Overlay */}
      {errorMessage && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#05050f]/90 px-4 text-center">
          <i className="ti ti-broadcast-off text-3xl text-[#E91E8C]" />
          <p className="text-[14px] font-medium text-white/85">{errorMessage}</p>
          <button
            type="button"
            onClick={() => setRetryToken((t) => t + 1)}
            className="inline-flex items-center gap-2 rounded-full bg-[#E91E8C] px-4 py-2 text-[13px] font-bold text-white transition-transform hover:scale-105"
          >
            <i className="ti ti-refresh text-base" />
            ပြန်လည်ချိတ်ဆက်မည်
          </button>
        </div>
      )}

      {/* Bottom Controls Bar (Play/Pause, LIVE badge, Volume, Zoom In/Out) */}
      <div
        className={`absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#05050f]/95 via-[#05050f]/60 to-transparent px-3.5 pb-3 pt-10 transition-opacity duration-300 sm:px-5 sm:pb-4 ${
          controlsVisible || !isPlaying ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Left: Play/Pause + LIVE indicator */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            title={isPlaying ? "Pause" : "Play"}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#E91E8C]"
          >
            <i
              className={`ti ${
                isPlaying ? "ti-player-pause-filled" : "ti-player-play-filled ml-0.5"
              } text-lg`}
            />
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E91E8C]/40 bg-[#E91E8C]/15 px-2.5 py-1 text-[11px] font-extrabold tracking-wider text-white">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E91E8C] shadow-[0_0_8px_#E91E8C]" />
            LIVE
          </span>
        </div>

        {/* Right: Volume + Zoom In/Out (Fullscreen) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-2.5 py-1.5 backdrop-blur-sm">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute" : "Mute"}
              title={isMuted ? "Unmute" : "Mute"}
              className="flex h-6 w-6 items-center justify-center text-white transition-colors hover:text-[#E91E8C]"
            >
              <i className={`ti ${volumeIcon} text-lg`} />
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              aria-label="Volume"
              className="hidden h-1 w-20 cursor-pointer accent-[#E91E8C] sm:block"
            />
          </div>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? "Zoom out (Exit fullscreen)" : "Zoom in (Fullscreen)"}
            title={isFullscreen ? "Zoom out (Exit fullscreen)" : "Zoom in (Fullscreen)"}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#E91E8C]"
          >
            <i className={`ti ${isFullscreen ? "ti-minimize" : "ti-maximize"} text-lg`} />
          </button>
        </div>
      </div>
    </div>
  );
}
