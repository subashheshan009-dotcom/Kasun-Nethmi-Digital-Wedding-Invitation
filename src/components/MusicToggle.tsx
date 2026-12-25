import React, {useEffect, useState} from 'react';
import {Volume2, VolumeX} from 'lucide-react';
import {ambientWeddingPlayer} from '../utils/ambientMusic';

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      ambientWeddingPlayer.pause();
    };
  }, []);

  const handleToggle = async () => {
    const nextState = await ambientWeddingPlayer.toggle();
    setPlaying(nextState);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      aria-pressed={playing}
      title={playing ? 'Mute wedding melody' : 'Play wedding melody'}
      className={`fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full flex items-center justify-center border transition-[background-color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.94] cursor-pointer shadow-[0_10px_28px_-10px_rgba(35,34,31,0.3)] hover:shadow-[0_14px_32px_-10px_rgba(74,94,80,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${
        playing
          ? 'bg-sage border-sage text-ivory'
          : 'bg-paper/95 backdrop-blur-md border-gold-line text-ink hover:border-gold'
      }`}
    >
      {playing && (
        <>
          <span
            className="absolute inset-0 rounded-full border border-sage/70 music-ring pointer-events-none"
            aria-hidden="true"
          />
          <span
            className="absolute inset-0 rounded-full border border-gold-light/60 music-ring-delayed pointer-events-none"
            aria-hidden="true"
          />
        </>
      )}
      <span key={playing ? 'on' : 'off'} className="relative z-10 inline-flex items-center justify-center state-swap-enter">
        {playing ? (
          <Volume2 className="w-5 h-5" aria-hidden="true" />
        ) : (
          <VolumeX className="w-5 h-5 text-ink-muted" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
