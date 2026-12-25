/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useCallback, useState} from 'react';
import {AmbientBackgroundVideo} from './components/AmbientBackgroundVideo';
import {CountdownSection} from './components/CountdownSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {IntroVideoStage} from './components/IntroVideoStage';
import {MusicToggle} from './components/MusicToggle';
import {QrCodeSection} from './components/QrCodeSection';
import {RsvpSection} from './components/RsvpSection';
import {ScheduleSection} from './components/ScheduleSection';
import {StorySection} from './components/StorySection';
import {VenueSection} from './components/VenueSection';
import {ambientWeddingPlayer} from './utils/ambientMusic';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introRunKey, setIntroRunKey] = useState(0);

  const handleOpenInvitation = () => {
    const storyEl = document.getElementById('story');
    if (storyEl) {
      storyEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    // Pause background harp melody cleanly so audio never clashes with the intro video
    ambientWeddingPlayer.pause();
    window.scrollTo({top: 0, behavior: 'auto'});
    setIntroRunKey((prev) => prev + 1);
    setShowIntro(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-transparent text-ink">
      {/* Persistent softly blurred full-viewport ambient video layer */}
      <AmbientBackgroundVideo />

      <IntroVideoStage
        key={introRunKey}
        visible={showIntro}
        onComplete={handleIntroComplete}
      />

      <div
        className={`relative z-10 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showIntro ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        <Header />

        <main>
          <HeroSection onOpenInvitation={handleOpenInvitation} />
          <CountdownSection />
          <StorySection />
          <ScheduleSection />
          <VenueSection />
          <RsvpSection />
          <QrCodeSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
        {!showIntro && <MusicToggle />}
      </div>
    </div>
  );
}
