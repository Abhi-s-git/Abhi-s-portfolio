"use client";

import { useMemo, useRef } from "react";

import { useFrame } from "@react-three/fiber";

import {
  AdditiveBlending,
  DoubleSide,
  type Mesh,
  type ShaderMaterial,
} from "three";

import {
  coronaVertexShader,
  coronaFragmentShader,
} from "../../shaders/corona_shader";

interface SolarCoronaProps {
  radius: number;
  intensity?: number;
}

export default function SolarCorona({
  radius,
  intensity = 0.65,
}: SolarCoronaProps) {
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

      uSunRadius: {
        value: radius,
      },
    }),
    [radius, intensity]
  );

  useFrame(({ clock, camera }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value =
        clock.getElapsedTime();
    }

    if (meshRef.current) {
      meshRef.current.quaternion.copy(
        camera.quaternion
      );
    }
  });

  return (
    <mesh
      ref={meshRef}
      name="solar-corona"
      raycast={() => null}
    >
      <planeGeometry
        args={[
          radius * 4.2,
          radius * 4.2,
        ]}
      />

      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={coronaVertexShader}
        fragmentShader={coronaFragmentShader}
        transparent
        depthWrite={false}
        depthTest
        blending={AdditiveBlending}
        side={DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
}