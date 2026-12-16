"use client";

import UniverseLighting from "./universe_lighting";
import PlanetarySystem from "./planetary_system";
import PlanetLabels from "./planet_labels";
import PlanetInteractions from "./planet_interactions";
import PlanetTargets from "./planet_targets";

import SpaceBackground from "../environments/space_background";

import Sun from "../sun/sun";

import UniverseEffects from "../effects/universe_effects";

import CinematicCamera from "../camera/cinematic_camera";
import CameraTelemetry from "../camera/camera_telemetry";
import PlanetTravel from "../camera/planet_travel";

import AtmosphericEntry from "../transitions/atmospheric_entry";

export default function UniverseScene() {
  return (
    <>
      <SpaceBackground />

      <UniverseLighting />

      <Sun
        radius={3.2}
        position={[0, 0, 0]}
      />

      <PlanetarySystem />

      <PlanetInteractions />

      <PlanetTargets />

      <PlanetLabels />

      <CinematicCamera />

      <PlanetTravel />

      <CameraTelemetry />

      <AtmosphericEntry />

      <UniverseEffects />
    </>
  );
}