"use client";

import { useEffect, useRef } from "react";

import type { PlanetConfig } from "../../../types/planet";

import { useInteractionStore } from "../../../stores/interaction_store";

import { useNavigationStore } from "../../../stores/navigation_store";

interface PlanetInteractionProps {
  planet: PlanetConfig;
}

const CLICK_THRESHOLD = 5;

export default function PlanetInteraction({
  planet,
}: PlanetInteractionProps) {
  const pointerDown = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const setHoveredPlanet = useInteractionStore(
    (state) => state.setHoveredPlanet
  );

  const clearHover = useInteractionStore(
    (state) => state.clearHover
  );

  useEffect(() => {
    return () => {
      clearHover(planet.id);
    };
  }, [planet.id, clearHover]);

  return (
    <mesh
      name={`interaction-${planet.id}`}
      position={planet.position}

      onPointerOver={(event) => {
        event.stopPropagation();

        setHoveredPlanet(planet.id);
      }}

      onPointerOut={() => {
        pointerDown.current = null;

        clearHover(planet.id);
      }}

      onPointerDown={(event) => {
        if (event.button !== 0) return;

        event.stopPropagation();

        pointerDown.current = {
          x: event.clientX,
          y: event.clientY,
        };
      }}

      onClick={(event) => {
        event.stopPropagation();

        const start = pointerDown.current;

        pointerDown.current = null;

        if (!start) return;

        const movement = Math.hypot(
          event.clientX - start.x,
          event.clientY - start.y
        );

        // Prevent accidental selection while dragging.
        if (
          movement > CLICK_THRESHOLD ||
          event.delta > CLICK_THRESHOLD
        ) {
          return;
        }

        const navigation =
          useNavigationStore.getState();

        // Prevent selection during cinematic travel.
        if (
          navigation.status === "travelling" ||
          navigation.status === "arriving"
        ) {
          return;
        }

        navigation.selectPlanet(planet.id);
      }}
    >
      <sphereGeometry
        args={[
          planet.radius * 1.04,
          32,
          32,
        ]}
      />

      <meshBasicMaterial
        transparent
        opacity={0}
        depthWrite={false}
        colorWrite={false}
      />
    </mesh>
  );
}