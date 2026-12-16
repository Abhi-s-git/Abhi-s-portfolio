"use client";

import { PLANETS } from "../../data/planets";

import PlanetTarget from "../planets/core/planet_target";

export default function PlanetTargets() {
  return (
    <group name="planet-targets">

      {PLANETS.map((planet) => (
        <PlanetTarget
          key={planet.id}
          planet={planet}
        />
      ))}

    </group>
  );
}