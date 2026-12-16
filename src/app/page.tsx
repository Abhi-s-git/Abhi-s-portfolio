import UniverseCanvas from "../components/universe/universe_canvas";

import Dashboard from "../components/interface/dashboard";

import PlanetLabelOverlay from "../components/interface/planet_label_overlay";

import TravelOverlay from "../components/transitions/travel_overlay";

import WorldTransition from "../components/transitions/world_transition";

export default function Home() {
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black">

      <UniverseCanvas />

      <PlanetLabelOverlay />

      <Dashboard />

      <TravelOverlay />

      <WorldTransition />

    </main>
  );
}