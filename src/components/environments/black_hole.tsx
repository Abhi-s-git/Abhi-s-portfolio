"use client";

import { useMemo, useRef } from "react";

import { useFrame } from "@react-three/fiber";

import {
  DoubleSide,
  type Mesh,
  type ShaderMaterial,
} from "three";

import {
  blackHoleVertexShader,
  blackHoleFragmentShader,
} from "../../shaders/black_hole_shader";

interface BlackHoleProps {
  position?: [number, number, number];
  size?: number;
  intensity?: number;
}

export default function BlackHole({
  position = [100, 50, -150],
  size = 48,
  intensity = 0.85,
}: BlackHoleProps) {
  const meshRef = useRef<Mesh>(null);

  const materialRef =
    useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: {
        value: 0,
      },

      uIntensity: {
        value: intensity,
      },
    }),
    [intensity]
  );

  useFrame(({ clock, camera }) => {
    // Animate the accretion disk
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value =
        clock.getElapsedTime();
    }

    // Keep the distant black hole facing
    // the camera during exploration
    if (meshRef.current) {
      meshRef.current.quaternion.copy(
        camera.quaternion
      );
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      name="distant-black-hole"
      raycast={() => null}
    >
      <planeGeometry args={[size, size]} />

      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={blackHoleVertexShader}
        fragmentShader={blackHoleFragmentShader}
        transparent
        depthWrite={false}
        depthTest
        toneMapped={false}
        side={DoubleSide}
      />
    </mesh>
  );
}