/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {CountdownSection} from './components/CountdownSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {MusicToggle} from './components/MusicToggle';
import {RsvpSection} from './components/RsvpSection';
import {ScheduleSection} from './components/ScheduleSection';
import {StorySection} from './components/StorySection';
import {VenueSection} from './components/VenueSection';

export default function App() {
  const handleOpenInvitation = () => {
    const storyEl = document.getElementById('story');
    if (storyEl) {
      storyEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Header />

      <main>
        <HeroSection onOpenInvitation={handleOpenInvitation} />
        <CountdownSection />
        <StorySection />
        <ScheduleSection />
        <VenueSection />
        <RsvpSection />
      </main>

      <Footer />
      <MusicToggle />
    </div>
  );
}
