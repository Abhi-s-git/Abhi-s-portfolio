"use client";

import { useMemo } from "react";
import { useTexture } from "@react-three/drei";

import {
  SRGBColorSpace,
  NoColorSpace,
  RepeatWrapping,
  ClampToEdgeWrapping,
} from "three";

import BasePlanet from "../core/base_planet";
import PlanetClouds from "../core/planet_clouds";

import { PLANETS } from "../../../data/planets";

export default function LocationPlanet() {
  const config = PLANETS.find(
    (planet) => planet.id === "location"
  )!;

  const [loadedSurface, loadedClouds] = useTexture([
    "/textures/planets/earth_surface.jpg",
    "/textures/planets/earth_clouds.jpg",
  ]);

  const surfaceTexture = useMemo(() => {
    loadedSurface.colorSpace = SRGBColorSpace;

    loadedSurface.wrapS = RepeatWrapping;
    loadedSurface.wrapT = ClampToEdgeWrapping;

    loadedSurface.anisotropy = 8;

    loadedSurface.needsUpdate = true;

    return loadedSurface;
  }, [loadedSurface]);

  const cloudTexture = useMemo(() => {
    loadedClouds.colorSpace = NoColorSpace;

    loadedClouds.wrapS = RepeatWrapping;
    loadedClouds.wrapT = ClampToEdgeWrapping;

    loadedClouds.anisotropy = 8;

    loadedClouds.needsUpdate = true;

    return loadedClouds;
  }, [loadedClouds]);

  return (
    <BasePlanet
      config={config}
      surfaceMap={surfaceTexture}
    >
      {/* Independently rotating clouds */}
      <PlanetClouds
        radius={config.radius}
        texture={cloudTexture}
        rotationSpeed={0.12}
        opacity={0.75}
      />
    </BasePlanet>
  );
}