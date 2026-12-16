"use client";

import { Html } from "@react-three/drei";

import type { PlanetConfig } from "../../../types/planet";

import {
  useNavigationStore,
} from "../../../stores/navigation_store";

import {
  useInteractionStore,
} from "../../../stores/interaction_store";

interface PlanetLabelProps {
  planet: PlanetConfig;
  index: number;
}

export default function PlanetLabel({
  planet,
  index,
}: PlanetLabelProps) {
  const selectedPlanet = useNavigationStore(
    (state) => state.selectedPlanet
  );

  const hoveredPlanet = useInteractionStore(
    (state) => state.hoveredPlanet
  );

  const isSelected =
    selectedPlanet === planet.id;

  const isHovered =
    hoveredPlanet === planet.id;

  const isActive = isSelected || isHovered;

  return (
    <group position={planet.position}>
      <Html
        position={[0, planet.radius + 0.85, 0]}
        center
        occlude
        distanceFactor={18}
        zIndexRange={[5, 0]}
        style={{
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        <div
          className={`
            pointer-events-none
            flex
            select-none
            flex-col
            items-center
            whitespace-nowrap
            transition-opacity
            duration-300
            ${isActive ? "opacity-100" : "opacity-80"}
          `}
        >
          {/* Destination number */}

          <div className="mb-1 flex items-center gap-2">

            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: planet.atmosphereColor,
                boxShadow: isActive
                  ? `0 0 15px ${planet.atmosphereColor}`
                  : `0 0 8px ${planet.atmosphereColor}`,
              }}
            />

            <span className="font-mono text-[9px] tracking-[0.2em] text-white/50">
              {String(index + 1).padStart(2, "0")}
              {" / DESTINATION"}
            </span>

          </div>

          {/* Planet name */}

          <div
            className={`
              px-3
              py-1.5
              text-sm
              font-medium
              uppercase
              tracking-[0.2em]
              transition-all
              duration-300
              ${
                isActive
                  ? "text-orange-200"
                  : "text-white/90"
              }
            `}
            style={{
              textShadow: isActive
                ? `0 0 15px ${planet.atmosphereColor}`
                : "0 2px 12px rgba(0,0,0,0.9)",
            }}
          >
            {planet.name}
          </div>

          {/* Horizontal accent line */}

          <div
            className="h-px w-full transition-opacity duration-300"
            style={{
              opacity: isActive ? 1 : 0.5,
              background: `linear-gradient(
                90deg,
                transparent,
                ${planet.atmosphereColor},
                transparent
              )`,
            }}
          />

          {/* Planet connector */}

          <div
            className="h-7 w-px"
            style={{
              background: `linear-gradient(
                to bottom,
                ${planet.atmosphereColor},
                transparent
              )`,
            }}
          />

          {/* Interaction status */}

          <div className="h-3">
            {isSelected ? (
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-orange-300">
                Target selected
              </span>
            ) : isHovered ? (
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/70">
                Destination detected
              </span>
            ) : null}
          </div>

        </div>
      </Html>
    </group>
  );
}