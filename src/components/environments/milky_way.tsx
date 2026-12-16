"use client";

import { useMemo } from "react";

import {
  BackSide,
  AdditiveBlending,
} from "three";

import {
  milkyWayVertexShader,
  milkyWayFragmentShader,
} from "../../shaders/milky_way_shader";

interface MilkyWayProps {
  radius?: number;
  intensity?: number;
  rotation?: [number, number, number];
}

export default function MilkyWay({
  radius = 340,
  intensity = 0.65,
  rotation = [0.35, 0.4, -0.45],
}: MilkyWayProps) {
  const uniforms = useMemo(
    () => ({
      uIntensity: {
        value: intensity,
      },
    }),
    [intensity]
  );

  return (
    <mesh
      rotation={rotation}
      name="milky-way"
      renderOrder={-90}
      raycast={() => null}
    >
      <sphereGeometry
        args={[radius, 64, 64]}
      />

      <shaderMaterial
        uniforms={uniforms}
        vertexShader={milkyWayVertexShader}
        fragmentShader={milkyWayFragmentShader}
        side={BackSide}
        transparent
        depthWrite={false}
        depthTest
        blending={AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}