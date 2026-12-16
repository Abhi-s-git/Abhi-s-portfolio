"use client";

import { PLANETS } from "../../data/planets";

import PlanetLabel from "../planets/core/planet_label";

export default function PlanetLabelOverlay() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        z-[5]
        overflow-hidden
        select-none
      "
    >
      {PLANETS.map((planet, index) => (
        <PlanetLabel
          key={planet.id}
          planet={planet}
          index={index}
        />
      ))}
    </div>
  );
}