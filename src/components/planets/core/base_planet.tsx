"use client";

import {
  useRef,
  type ReactNode,
} from "react";

import { useFrame } from "@react-three/fiber";

import type {
  Mesh,
  Texture,
} from "three";

import type {
  PlanetConfig,
} from "../../../types/planet";

interface BasePlanetProps {
  config: PlanetConfig;

  surfaceMap?: Texture;
  normalMap?: Texture;
  roughnessMap?: Texture;
  emissiveMap?: Texture;

  emissiveColor?: string;
  emissiveIntensity?: number;

  children?: ReactNode;
}

export default function BasePlanet({
  config,
  surfaceMap,
  normalMap,
  roughnessMap,
  emissiveMap,
  emissiveColor = "#000000",
  emissiveIntensity = 0,
  children,
}: BasePlanetProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y +=
        delta * config.rotationSpeed;
    }
  });

  return (
    <group
      position={config.position}
      name={`planet-${config.id}`}
    >
      <group rotation={[0, 0, config.axialTilt]}>
        {/* Rotating planetary surface */}
        <mesh ref={meshRef}>
          <sphereGeometry
            args={[
              config.radius,
              96,
              96,
            ]}
          />

          <meshStandardMaterial
            color={
              surfaceMap
                ? "#FFFFFF"
                : config.color
            }
            map={surfaceMap}
            normalMap={normalMap}
            roughnessMap={roughnessMap}
            emissiveMap={emissiveMap}
            emissive={emissiveColor}
            emissiveIntensity={emissiveIntensity}
            roughness={config.roughness}
            metalness={config.metalness}
          />
        </mesh>

        {/* Atmospheres, rings and additional effects */}
        {children}
      </group>
    </group>
  );
}