"use client";

import { PLANETS } from "../../data/planets";

import PlanetLabel from "../planets/core/planet_label";

export default function PlanetLabels() {
  return (
    <group name="planet-labels">
      {PLANETS.map((planet, index) => (
        <PlanetLabel
          key={planet.id}
          planet={planet}
          index={index}
        />
      ))}
    </group>
  );
}