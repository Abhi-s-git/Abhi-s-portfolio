"use client";

import { useMemo } from "react";
import { useTexture } from "@react-three/drei";

import {
  SRGBColorSpace,
  RepeatWrapping,
  ClampToEdgeWrapping,
} from "three";

import BasePlanet from "../core/base_planet";
import PlanetRings from "../core/planet_rings";

import { PLANETS } from "../../../data/planets";

export default function EducationPlanet() {
  const config = PLANETS.find(
    (planet) => planet.id === "education"
  )!;

  const [loadedSurface, loadedRing] = useTexture([
    "/textures/planets/saturn_surface.jpg",
    "/textures/planets/saturn_ring.png",
  ]);

  const surfaceTexture = useMemo(() => {
    loadedSurface.colorSpace = SRGBColorSpace;

    loadedSurface.wrapS = RepeatWrapping;
    loadedSurface.wrapT = ClampToEdgeWrapping;

    loadedSurface.anisotropy = 8;
    loadedSurface.needsUpdate = true;

    return loadedSurface;
  }, [loadedSurface]);

  const ringTexture = useMemo(() => {
    loadedRing.colorSpace = SRGBColorSpace;

    loadedRing.wrapS = ClampToEdgeWrapping;
    loadedRing.wrapT = ClampToEdgeWrapping;

    loadedRing.anisotropy = 8;
    loadedRing.needsUpdate = true;

    return loadedRing;
  }, [loadedRing]);

  return (
    <BasePlanet
      config={config}
      surfaceMap={surfaceTexture}
    >
      {/* Saturn's planetary ring system */}
      <PlanetRings
        radius={config.radius}
        texture={ringTexture}
        innerRadius={1.3}
        outerRadius={2.3}
        opacity={0.9}
      />
    </BasePlanet>
  );
}