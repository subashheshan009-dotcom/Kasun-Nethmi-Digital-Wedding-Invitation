import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowRight, Play, Volume2, VolumeX} from 'lucide-react';
import {INTRO_VIDEO_PATH, WEDDING} from '../data/wedding';

interface IntroVideoStageProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroVideoStage({visible, onComplete}: IntroVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const hasExitedRef = useRef(false);

  const [exiting, setExiting] = useState(false);
  const [muted, setMuted] = useState(true);
  const [needsTapToPlay, setNeedsTapToPlay] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const triggerExit = useCallback(
    (delayBeforeFadeMs = 0) => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;

      const startFade = () => {
        setExiting(true);
        finishTimerRef.current = window.setTimeout(() => {
          if (videoRef.current) {
            videoRef.current.pause();
          }
          onComplete();
        }, 680);
      };

      if (delayBeforeFadeMs > 0) {
        finishTimerRef.current = window.setTimeout(startFade, delayBeforeFadeMs);
      } else {
        startFade();
      }
    },
    [onComplete]
  );

  // Lock page scroll while full-screen intro is open & start muted autoplay cleanly
  useEffect(() => {
    if (!visible) return;

    hasExitedRef.current = false;
    setExiting(false);
    setNeedsTapToPlay(false);
    setVideoError(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }

    if (video) {
      video.currentTime = 0;
      video.muted = true;
      setMuted(true);

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setNeedsTapToPlay(true);
        });
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
    };
  }, [visible]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;

    const progress = Math.min(1, Math.max(0, video.currentTime / video.duration));
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
  };

  const handleToggleMute = async () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);

    if (video.paused) {
      try {
        await video.play();
        setNeedsTapToPlay(false);
      } catch {
        // Ignore restricted playback errors
      }
    }
  };

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setNeedsTapToPlay(false);
    } catch {
      triggerExit(0);
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${WEDDING.coupleDisplay} wedding video invitation`}
      className={`fixed inset-0 z-50 w-screen h-[100dvh] overflow-hidden bg-ink text-ivory transition-[opacity,transform] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 scale-[1.015] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Full-viewport edge-to-edge intro video */}
      {!videoError ? (
        <video
          ref={videoRef}
          src={INTRO_VIDEO_PATH}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => triggerExit(260)}
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center bg-[#1c1a17]">
          <p className="font-serif text-4xl text-ivory">{WEDDING.coupleDisplay}</p>
          <p className="mt-2 text-xs text-gold-light tracking-[0.18em]">
            {WEDDING.shortDate}
          </p>
          <button
            type="button"
            onClick={() => triggerExit(0)}
            className="mt-6 min-h-[44px] px-7 py-2.5 text-sm font-medium bg-sage text-ivory rounded-sm cursor-pointer hover:bg-gold transition-colors"
          >
            Open Invitation
          </button>
        </div>
      )}

      {/* Subtle translucent dark edge gradients ONLY at top and bottom for legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 sm:h-36 bg-gradient-to-b from-black/60 via-black/22 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-48 bg-gradient-to-t from-black/68 via-black/28 to-transparent"
        aria-hidden="true"
      />

      {/* Fallback tap-to-play overlay only if autoplay is strictly blocked */}
      {needsTapToPlay && !videoError && (
        <button
          type="button"
          onClick={handleManualPlay}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] text-ivory cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
        >
          <span className="w-16 h-16 rounded-full border border-ivory/75 bg-black/45 flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95">
            <Play className="w-7 h-7 text-ivory ml-0.5" aria-hidden="true" />
          </span>
          <span className="mt-3 text-xs font-medium tracking-[0.2em] text-ivory">
            Tap to Play Video
          </span>
        </button>
      )}

      {/* Floating Top Bar: Top-left title & Top-right Skip button */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-8 pt-4 sm:pt-6">
        <p className="font-serif text-lg sm:text-xl font-medium tracking-tight text-ivory drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] min-w-0 truncate">
          {WEDDING.coupleDisplay}
          <span className="mx-2 text-ivory/75" aria-hidden="true">
            •
          </span>
          <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.14em] text-ivory/90">
            A Special Moment
          </span>
        </p>

        <button
          type="button"
          onClick={() => triggerExit(0)}
          className="btn-gold-sheen inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium tracking-wide text-ivory border border-ivory/50 bg-black/35 backdrop-blur-md hover:border-ivory hover:bg-black/55 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] rounded-sm transition-[background-color,border-color,transform] duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
        >
          <span>Skip Invitation</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </header>

      {/* Floating Bottom-Center Controls: Sound Toggle + Date/Venue Caption */}
      <footer className="absolute inset-x-0 bottom-0 z-30 px-4 sm:px-8 pb-6 sm:pb-8 flex flex-col items-center gap-3 text-center">
        <button
          type="button"
          onClick={handleToggleMute}
          aria-pressed={!muted}
          aria-label={muted ? 'Unmute intro video' : 'Mute intro video'}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-sm border border-ivory/45 bg-black/35 backdrop-blur-md text-xs sm:text-sm font-medium text-ivory hover:border-ivory hover:bg-black/55 active:scale-[0.97] transition-[background-color,border-color,transform] duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
        >
          {muted ? (
            <>
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Tap for Sound</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sound On</span>
            </>
          )}
        </button>

        <p className="text-xs sm:text-[13px] tracking-[0.14em] text-ivory/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
          {WEDDING.shortDate}
          <span className="mx-2 text-ivory/70" aria-hidden="true">
            ·
          </span>
          {WEDDING.venue.name}, Kandy
        </p>
      </footer>

      {/* Hairline progress bar along bottom edge */}
      {!videoError && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-ivory/25 overflow-hidden"
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-gold-light via-ivory to-gold-light scale-x-0 transition-transform duration-150 ease-linear"
          />
        </div>
      )}
    </div>
  );
}
