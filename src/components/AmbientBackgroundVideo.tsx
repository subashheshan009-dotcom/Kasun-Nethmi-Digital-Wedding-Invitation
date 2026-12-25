import React, {useEffect, useRef, useState} from 'react';
import {AMBIENT_BG_VIDEO_PATH} from '../data/wedding';

/**
 * Persistent full-viewport softly blurred ambient wedding video backdrop.
 * Stays anchored at z-0 behind transparent/translucent z-10 page content while
 * keeping all text, cards, buttons, and the QR code crisp and scannable.
 */
export function AmbientBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    video.muted = true;
    video.defaultMuted = true;

    const tryPlay = () => {
      if (prefersReduced) {
        video.pause();
        return;
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Strict mobile WebViews may defer autoplay until first tap
        });
      }
    };

    tryPlay();
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    const handleFirstGesture = () => {
      if (video.paused && !prefersReduced) {
        tryPlay();
      }
    };
    window.addEventListener('pointerdown', handleFirstGesture, {once: true, passive: true});

    return () => {
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      window.removeEventListener('pointerdown', handleFirstGesture);
    };
  }, [videoFailed]);

  return (
    <div
      className={`fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden ${
        videoFailed ? 'bg-[#FAF7F2]' : 'bg-transparent'
      }`}
      aria-hidden="true"
    >
      {!videoFailed && (
        <video
          ref={videoRef}
          src={AMBIENT_BG_VIDEO_PATH}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none scale-105 blur-[12px] saturate-[1.06] contrast-[1.04] brightness-[0.98] opacity-100"
        />
      )}

      {/* Balanced semi-transparent ivory veil so video motion shows calmly without hurting contrast */}
      <div className="absolute inset-0 w-full h-full pointer-events-none bg-[rgba(250,247,242,0.58)]" />
    </div>
  );
}
