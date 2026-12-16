"use client";

import { useMemo } from "react";
import { useTexture } from "@react-three/drei";

import {
  SRGBColorSpace,
  RepeatWrapping,
  ClampToEdgeWrapping,
} from "three";

import BasePlanet from "../core/base_planet";
import PlanetAtmosphere from "../core/planet_atmosphere";

import { PLANETS } from "../../../data/planets";

export default function AboutPlanet() {
  const config = PLANETS.find(
    (planet) => planet.id === "about"
  )!;

  const loadedTexture = useTexture(
    "/textures/planets/mars_surface.jpg"
  );

  const surfaceTexture = useMemo(() => {
    loadedTexture.colorSpace = SRGBColorSpace;

    loadedTexture.wrapS = RepeatWrapping;
    loadedTexture.wrapT = ClampToEdgeWrapping;

    loadedTexture.anisotropy = 8;

    loadedTexture.needsUpdate = true;

    return loadedTexture;
  }, [loadedTexture]);

  return (
    <BasePlanet
      config={config}
      surfaceMap={surfaceTexture}
    >
      {/* Thin rocky planetary atmosphere */}
      <PlanetAtmosphere
        radius={config.radius}
        color="#D68A45"
        intensity={0.25}
        thickness={0.035}
        power={3.5}
      />
    </BasePlanet>
  );
}