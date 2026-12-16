"use client";

import { useMemo } from "react";

import {
  AdditiveBlending,
  BackSide,
  Color,
} from "three";

import {
  planetAtmosphereVertexShader,
  planetAtmosphereFragmentShader,
} from "../../../shaders/planet_atmosphere_shader";

interface PlanetAtmosphereProps {
  radius: number;
  color: string;
  intensity?: number;
  thickness?: number;
  power?: number;
}

export default function PlanetAtmosphere({
  radius,
  color,
  intensity = 0.35,
  thickness = 0.04,
  power = 3.0,
}: PlanetAtmosphereProps) {
  const uniforms = useMemo(
    () => ({
      uColor: {
        value: new Color(color),
      },

      uIntensity: {
        value: intensity,
      },

      uPower: {
        value: power,
      },
    }),
    [color, intensity, power]
  );

  return (
    <mesh>
      <sphereGeometry
        args={[
          radius * (1 + thickness),
          64,
          64,
        ]}
      />

      <shaderMaterial
        uniforms={uniforms}
        vertexShader={
          planetAtmosphereVertexShader
        }
        fragmentShader={
          planetAtmosphereFragmentShader
        }
        transparent
        depthWrite={false}
        side={BackSide}
        blending={AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}