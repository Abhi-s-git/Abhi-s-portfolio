"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

import type {
  Mesh,
  Texture,
} from "three";

interface PlanetCloudsProps {
  radius: number;
  texture: Texture;
  rotationSpeed?: number;
  opacity?: number;
}

export default function PlanetClouds({
  radius,
  texture,
  rotationSpeed = 0.12,
  opacity = 0.8,
}: PlanetCloudsProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y +=
        delta * rotationSpeed;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry
        args={[
          radius * 1.012,
          96,
          96,
        ]}
      />

      <meshStandardMaterial
        color="#FFFFFF"
        alphaMap={texture}
        transparent
        opacity={opacity}
        depthWrite={false}
        roughness={1}
        metalness={0}
      />
    </mesh>
  );
}