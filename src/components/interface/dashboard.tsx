import UniverseBrand from "./universe_brand";

import HeroIntro from "./hero_intro";
import DestinationPreview from "./destination_preview";
import UniverseMenu from "../navigation/universe_menu";
import SpaceCompass from "./space_compass";
import SoundToggle from "./sound_toggle";

export default function Dashboard() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">

      {/* Top navigation */}

      <header className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between px-6 py-6 md:px-12 md:py-9">

        <UniverseBrand />

        <div className="flex items-center gap-3 md:gap-4">
  <SoundToggle />

  <UniverseMenu />
</div>

      </header>

      {/* Main introduction */}

      <div className="absolute inset-y-0 left-0 flex w-full items-center px-6 sm:w-[65%] md:w-[45%] md:px-12 lg:px-16">

        <HeroIntro />

      </div>

      {/* Bottom exploration instructions */}

      <footer className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-6 py-6 md:px-12 md:py-8">

        <div className="hidden space-y-2 sm:block">

          <p className="text-[9px] uppercase tracking-[0.3em] text-white/35">
            Navigation controls
          </p>

          <div className="flex items-center gap-5 text-[10px] tracking-wide text-white/55">

            <span>Drag to rotate</span>

            <span className="h-1 w-1 rounded-full bg-white/30" />

            <span>Scroll to zoom</span>

          </div>

        </div>


          <div className="ml-auto">
  <SpaceCompass />
</div>

        

      </footer>
<DestinationPreview />
    </div>
  );
}