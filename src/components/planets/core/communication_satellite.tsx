"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

import type {
  MeshStandardMaterial,
} from "three";

interface CommunicationSatelliteProps {
  scale?: number;
  signalPhase?: number;
}

export default function CommunicationSatellite({
  scale = 1,
  signalPhase = 0,
}: CommunicationSatelliteProps) {
  const signalRef =
    useRef<MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (signalRef.current) {
      const time = clock.getElapsedTime();

      signalRef.current.emissiveIntensity =
        0.5 +
        Math.pow(
          0.5 +
            0.5 * Math.sin(
              time * 3 + signalPhase
            ),
          4
        ) * 3;
    }
  });

  return (
    <group scale={scale}>
      {/* Main satellite body */}
      <mesh>
        <boxGeometry args={[0.24, 0.24, 0.32]} />

        <meshStandardMaterial
          color="#A5A9B0"
          metalness={0.65}
          roughness={0.4}
        />
      </mesh>

      {/* Left solar panel */}
      <mesh position={[-0.38, 0, 0]}>
        <boxGeometry args={[0.48, 0.025, 0.23]} />

        <meshStandardMaterial
          color="#12345B"
          metalness={0.45}
          roughness={0.35}
        />
      </mesh>

      {/* Right solar panel */}
      <mesh position={[0.38, 0, 0]}>
        <boxGeometry args={[0.48, 0.025, 0.23]} />

        <meshStandardMaterial
          color="#12345B"
          metalness={0.45}
          roughness={0.35}
        />
      </mesh>

      {/* Solar panel support structure */}
      <mesh>
        <boxGeometry args={[0.8, 0.035, 0.035]} />

        <meshStandardMaterial
          color="#A0A0A0"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Antenna support */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry
          args={[0.015, 0.025, 0.16, 12]}
        />

        <meshStandardMaterial
          color="#D0D0D0"
          metalness={0.7}
          roughness={0.35}
        />
      </mesh>

      {/* Communication dish */}
      <mesh position={[0, 0.28, 0]}>
        <sphereGeometry
          args={[
            0.13,
            24,
            12,
            0,
            Math.PI * 2,
            Math.PI / 2,
            Math.PI / 3,
          ]}
        />

        <meshStandardMaterial
          color="#D5D8DE"
          metalness={0.6}
          roughness={0.4}
          side={2}
        />
      </mesh>

      {/* Pulsing communication beacon */}
      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.035, 16, 16]} />

        <meshStandardMaterial
          ref={signalRef}
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}