"use client";

import { useEffect } from "react";

import { useThree } from "@react-three/fiber";

import { PLANETS } from "../../data/planets";

import PlanetInteraction from "../planets/core/planet_interaction";

import {
  useInteractionStore,
} from "../../stores/interaction_store";

export default function PlanetInteractions() {
  const { gl } = useThree();

  const hoveredPlanet = useInteractionStore(
    (state) => state.hoveredPlanet
  );

  const setHoveredPlanet = useInteractionStore(
    (state) => state.setHoveredPlanet
  );

  useEffect(() => {
    const canvas = gl.domElement;

    canvas.style.cursor = hoveredPlanet
      ? "pointer"
      : "grab";

    return () => {
      canvas.style.cursor = "";
    };
  }, [gl, hoveredPlanet]);

  useEffect(() => {
    const canvas = gl.domElement;

    function handlePointerLeave() {
      setHoveredPlanet(null);
    }

    canvas.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    return () => {
      canvas.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );

      setHoveredPlanet(null);
    };
  }, [gl, setHoveredPlanet]);

  return (
    <group name="planet-interactions">
      {PLANETS.map((planet) => (
        <PlanetInteraction
          key={planet.id}
          planet={planet}
        />
      ))}
    </group>
  );
}