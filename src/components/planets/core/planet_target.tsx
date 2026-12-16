"use client";

import { Billboard, Line } from "@react-three/drei";

import type { PlanetConfig } from "../../../types/planet";

import { useInteractionStore } from "../../../stores/interaction_store";

import { useNavigationStore } from "../../../stores/navigation_store";

interface PlanetTargetProps {
  planet: PlanetConfig;
}

export default function PlanetTarget({
  planet,
}: PlanetTargetProps) {
  const isHovered = useInteractionStore(
    (state) => state.hoveredPlanet === planet.id
  );

  const isSelected = useNavigationStore(
    (state) => state.selectedPlanet === planet.id
  );

  if (!isHovered && !isSelected) {
    return null;
  }

  const size = planet.radius * 1.35;

  const corner = size * 0.24;

  const color = isSelected
    ? "#FDBA74"
    : planet.atmosphereColor;

  return (
    <Billboard
      position={planet.position}
      follow
    >

      {/* Top-left bracket */}

      <Line
        points={[
          [-size, size - corner, 0],
          [-size, size, 0],
          [-size + corner, size, 0],
        ]}
        color={color}
        lineWidth={1.2}
        transparent
        opacity={0.75}
        depthWrite={false}
        raycast={() => null}
      />

      {/* Top-right bracket */}

      <Line
        points={[
          [size - corner, size, 0],
          [size, size, 0],
          [size, size - corner, 0],
        ]}
        color={color}
        lineWidth={1.2}
        transparent
        opacity={0.75}
        depthWrite={false}
        raycast={() => null}
      />

      {/* Bottom-left bracket */}

      <Line
        points={[
          [-size, -size + corner, 0],
          [-size, -size, 0],
          [-size + corner, -size, 0],
        ]}
        color={color}
        lineWidth={1.2}
        transparent
        opacity={0.75}
        depthWrite={false}
        raycast={() => null}
      />

      {/* Bottom-right bracket */}

      <Line
        points={[
          [size - corner, -size, 0],
          [size, -size, 0],
          [size, -size + corner, 0],
        ]}
        color={color}
        lineWidth={1.2}
        transparent
        opacity={0.75}
        depthWrite={false}
        raycast={() => null}
      />

    </Billboard>
  );
}