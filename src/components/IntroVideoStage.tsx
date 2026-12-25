import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowRight, Play, Volume2, VolumeX} from 'lucide-react';
import {INTRO_VIDEO_PATH, WEDDING} from '../data/wedding';
import {CornerSprig, FloralDivider} from './BotanicalOrnament';

interface IntroVideoStageProps {
  visible: boolean;
  onComplete: () => void;
}

const DEFAULT_RATE = 0.8;
const REVEAL_SLOW_RATE = 0.72;
const REVEAL_PROGRESS_THRESHOLD = 0.56;

export function IntroVideoStage({visible, onComplete}: IntroVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const hasExitedRef = useRef(false);

  const [exiting, setExiting] = useState(false);
  const [muted, setMuted] = useState(true);
  const [needsTapToPlay, setNeedsTapToPlay] = useState(false);
  const [isRevealMoment, setIsRevealMoment] = useState(false);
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

  // Lock page scroll while premiere stage is open & reset playback cleanly on replay
  useEffect(() => {
    if (!visible) return;

    hasExitedRef.current = false;
    setExiting(false);
    setIsRevealMoment(false);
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
      video.defaultPlaybackRate = DEFAULT_RATE;
      video.playbackRate = DEFAULT_RATE;
      video.muted = true;
      setMuted(true);

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Graceful fallback if strict browser blocks even muted autoplay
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

    const inReveal = progress >= REVEAL_PROGRESS_THRESHOLD;
    if (inReveal !== isRevealMoment) {
      setIsRevealMoment(inReveal);
      // Ease playback rate gently for a dreamy wedding-outfit reveal
      const targetRate = inReveal ? REVEAL_SLOW_RATE : DEFAULT_RATE;
      if (Math.abs(video.playbackRate - targetRate) > 0.01) {
        video.playbackRate = targetRate;
      }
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
        // Ignore play errors on restricted devices
      }
    }
  };

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.playbackRate = DEFAULT_RATE;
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
      aria-label={`${WEDDING.coupleDisplay} wedding transition premiere`}
      className={`fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#1a1815] text-ivory transition-[opacity,transform] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Rich warm charcoal, antique gold & soft champagne premiere backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_48%,rgba(196,164,106,0.22),rgba(35,31,26,0.92)_62%,#161411_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(238,231,214,0.14),transparent_42%),radial-gradient(circle_at_84%_82%,rgba(154,118,56,0.18),transparent_46%)]"
        aria-hidden="true"
      />

      {/* Subtle golden diagonal light rays */}
      <div
        className="pointer-events-none absolute -inset-x-1/4 -top-1/4 h-[140%] intro-ray bg-[linear-gradient(108deg,transparent_28%,rgba(222,198,148,0.12)_42%,rgba(250,248,243,0.06)_48%,transparent_60%)]"
        aria-hidden="true"
      />

      {/* Subtle decorative outer frame corners on desktop */}
      <CornerSprig className="hidden sm:block absolute top-5 left-5 w-14 h-14 opacity-55 pointer-events-none" />
      <CornerSprig className="hidden sm:block absolute bottom-5 left-5 w-14 h-14 -rotate-90 opacity-45 pointer-events-none" />
      <CornerSprig className="hidden sm:block absolute bottom-5 right-5 w-14 h-14 rotate-180 opacity-45 pointer-events-none" />

      {/* Top premiere chrome: subtle label + always-tappable Skip button */}
      <header className="relative z-20 flex items-center justify-between gap-4 px-4 sm:px-8 pt-4 sm:pt-6">
        <div className="min-w-0">
          <p className="font-serif text-lg sm:text-xl tracking-tight text-ivory/95 truncate">
            {WEDDING.coupleDisplay}
            <span className="hidden sm:inline text-gold-light/70 mx-2.5" aria-hidden="true">
              ·
            </span>
            <span className="block sm:inline font-sans text-[11px] sm:text-xs font-medium tracking-[0.18em] text-gold-light/90">
              A Special Moment
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => triggerExit(0)}
          className="btn-gold-sheen inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium tracking-wide text-ivory border border-gold-light/55 bg-[#24201b]/75 backdrop-blur-md hover:border-gold-light hover:bg-gold/25 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] rounded-sm transition-[background-color,border-color,transform] duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
        >
          <span>Skip Invitation</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </header>

      {/* Centerpiece rounded gold-trimmed cinema card */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-5 py-3 sm:py-4 min-h-0">
        <div className="relative intro-card-enter h-full max-h-[68svh] sm:max-h-[72svh] aspect-[9/16] max-w-[calc(100vw-2.5rem)]">
          {/* Soft warm halo radiating behind the cinema card */}
          <div
            className="pointer-events-none absolute -inset-6 rounded-[36px] bg-[radial-gradient(circle,rgba(196,164,106,0.28),transparent_70%)] intro-glow"
            aria-hidden="true"
          />

          {/* Offset architectural outer gold hairline */}
          <div
            className="pointer-events-none absolute -inset-2 rounded-[26px] border border-gold-light/35"
            aria-hidden="true"
          />

          {/* Cinema video card */}
          <div className="relative w-full h-full rounded-[20px] overflow-hidden border border-gold-light/70 bg-[#12100d] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.72)]">
            {!videoError ? (
              <>
                <video
                  ref={videoRef}
                  src={INTRO_VIDEO_PATH}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={() => triggerExit(380)}
                  onError={() => setVideoError(true)}
                  className={`w-full h-full object-cover intro-film-grade ${
                    isRevealMoment ? 'intro-film-grade-reveal' : ''
                  }`}
                />

                {/* Subtle warm-gold film veil intensifying smoothly on outfit reveal */}
                <div
                  className={`pointer-events-none absolute inset-0 intro-warm-veil transition-opacity duration-1000 ${
                    isRevealMoment ? 'opacity-95' : 'opacity-45'
                  }`}
                  aria-hidden="true"
                />

                {/* Soft cinematic edge vignette */}
                <div
                  className="pointer-events-none absolute inset-0 intro-edge-vignette"
                  aria-hidden="true"
                />

                {/* Delicate top/bottom inner hairline sheen */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161411]/75 via-[#161411]/20 to-transparent"
                  aria-hidden="true"
                />

                {/* Subtle reveal whisper caption near the end */}
                <div
                  className={`pointer-events-none absolute inset-x-4 bottom-6 text-center transition-[opacity,transform] duration-700 ${
                    isRevealMoment
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-2'
                  }`}
                  aria-hidden={!isRevealMoment}
                >
                  <p className="font-serif italic text-xl text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                    Forever Begins Here
                  </p>
                </div>

                {/* Hairline antique gold progress bar */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-ivory/20 overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-gradient-to-r from-gold via-gold-light to-[#f2e6cc] scale-x-0 transition-transform duration-150 ease-linear"
                  />
                </div>

                {/* Fallback tap-to-play overlay if browser blocks autoplay */}
                {needsTapToPlay && (
                  <button
                    type="button"
                    onClick={handleManualPlay}
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#181512]/55 backdrop-blur-[2px] text-ivory cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <span className="w-16 h-16 rounded-full border border-gold-light/80 bg-[#231f1a]/80 flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95">
                      <Play className="w-7 h-7 text-gold-light ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="mt-3 text-xs font-medium tracking-[0.2em] text-ivory/95">
                      Tap to Play Premiere
                    </span>
                  </button>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center w-full h-full px-6 text-center bg-[#1d1a16]">
                <p className="font-serif text-3xl text-ivory">{WEDDING.coupleDisplay}</p>
                <p className="mt-2 text-xs text-gold-light tracking-[0.16em]">
                  {WEDDING.shortDate}
                </p>
                <button
                  type="button"
                  onClick={() => triggerExit(0)}
                  className="mt-6 min-h-[44px] px-6 py-2.5 text-sm font-medium bg-sage text-ivory rounded-sm cursor-pointer hover:bg-gold transition-colors"
                >
                  Open Invitation
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom premiere controls: Sound toggle + subtle divider + date */}
      <footer className="relative z-20 px-4 sm:px-8 pb-5 sm:pb-6 flex flex-col items-center gap-2.5">
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-pressed={!muted}
            aria-label={muted ? 'Unmute intro video' : 'Mute intro video'}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-sm border border-gold-light/45 bg-[#24201b]/75 backdrop-blur-md text-xs sm:text-sm font-medium text-ivory hover:border-gold-light hover:bg-gold/20 active:scale-[0.97] transition-[background-color,border-color,transform] duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
          >
            {muted ? (
              <>
                <VolumeX className="w-4 h-4 text-gold-light shrink-0" aria-hidden="true" />
                <span>Tap for Sound</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-gold-light shrink-0" aria-hidden="true" />
                <span>Sound On</span>
              </>
            )}
          </button>
        </div>

        <div className="w-full max-w-xs opacity-65">
          <FloralDivider variant="compact" />
        </div>

        <p className="text-[11px] sm:text-xs tracking-[0.18em] text-ivory/65 text-center">
          {WEDDING.shortDate}
          <span className="mx-2 text-gold-light/70" aria-hidden="true">
            ·
          </span>
          {WEDDING.venue.name}, Kandy
        </p>
      </footer>
    </div>
  );
}
