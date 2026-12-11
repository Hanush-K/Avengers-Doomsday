import { motion } from 'motion/react';
import { HERO_CONFIG } from '../config/hero';
import { Navbar } from '../components/layout/Navbar';
import { HeroBackground } from '../components/hero/HeroBackground';
import { FlipClock } from '../components/countdown/FlipClock';
import { ExploreButton } from '../components/hero/ExploreButton';
import { ScrollIndicator } from '../components/hero/ScrollIndicator';
import { RoadToDoomsdaySection } from '../components/timeline/RoadToDoomsdaySection';
import { CastCrewSection } from '../components/cast/CastCrewSection';
import { OfficialLinksSection } from '../components/official/OfficialLinksSection';
import { DoomsForumSection } from '../components/forum/DoomsForumSection';

export function HomePage() {
  return (
    <div className="bg-obsidian text-text-primary">
      <Navbar />

      {/* Full-Screen Cinematic Hero */}
      <motion.section
        id="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative flex min-h-dvh w-full flex-col items-center justify-end overflow-hidden px-3 pt-20 pb-6 sm:px-6 sm:pt-24 sm:pb-8 lg:pb-10"
      >
        <HeroBackground />

        {/* Upper & central frame kept open so Doctor Doom remains the visual focus */}
        <div className="flex-1" aria-hidden="true" />

        {/* Countdown (or Arrival Message) + Explore CTA */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-6 pb-8 sm:gap-8 sm:pb-10"
        >
          <FlipClock />
          <ExploreButton targetId={HERO_CONFIG.nextSectionId} />
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <div className="relative z-10">
          <ScrollIndicator targetId={HERO_CONFIG.nextSectionId} />
        </div>
      </motion.section>

      {/* Road to Doomsday Timeline Section */}
      <RoadToDoomsdaySection />

      {/* Cast & Crew Section */}
      <CastCrewSection />

      {/* Official Links Section */}
      <OfficialLinksSection />

      {/* Doom's Forum Section */}
      <DoomsForumSection />
    </div>
  );
}
