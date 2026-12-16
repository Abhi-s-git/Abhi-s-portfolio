"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import {
  AdditiveBlending,
  CatmullRomCurve3,
  Group,
  ShaderMaterial,
  Vector3,
} from "three";

import {
  flareVertexShader,
  flareFragmentShader,
} from "../../shaders/flare_shader";

interface SolarFlaresProps {
  radius: number;
}

interface FlareProps {
  radius: number;
  angle: number;
  height: number;
  width: number;
  offset: number;
  tilt: number;
}

function Flare({
  radius,
  angle,
  height,
  width,
  offset,
  tilt,
}: FlareProps) {
  const materialRef = useRef<ShaderMaterial>(null);

  const curve = useMemo(() => {
    const points: Vector3[] = [];

    const segments = 40;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;

      const theta =
        angle + (t - 0.5) * width;

      const elevation =
        Math.sin(t * Math.PI) * height;

      const distance =
        radius + elevation;

      points.push(
        new Vector3(
          Math.cos(theta) * distance,
          Math.sin(t * Math.PI) * height * 0.35,
          Math.sin(theta) * distance
        )
      );
    }

    return new CatmullRomCurve3(points);
  }, [radius, angle, height, width]);

  const uniforms = useMemo(
    () => ({
      uTime: {
        value: 0,
      },

      uOffset: {
        value: offset,
      },

      uIntensity: {
        value: 0.8,
      },
    }),
    [offset]
  );

  useFrame(({ clock }) => {
    if (!materialRef.current) return;

    const time = clock.getElapsedTime();

    materialRef.current.uniforms.uTime.value =
      time;

    materialRef.current.uniforms.uIntensity.value =
      0.65 +
      Math.sin(time * 0.8 + offset) * 0.25;
  });

  return (
    <group rotation={[tilt, 0, 0]}>
      {/* Bright plasma core */}
      <mesh>
        <tubeGeometry
          args={[
            curve,
            64,
            radius * 0.008,
            8,
            false,
          ]}
        />

        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={flareVertexShader}
          fragmentShader={flareFragmentShader}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Surrounding plasma glow */}
      <mesh>
        <tubeGeometry
          args={[
            curve,
            64,
            radius * 0.022,
            8,
            false,
          ]}
        />

        <meshBasicMaterial
          color="#FF4500"
          transparent
          opacity={0.08}
          depthWrite={false}
          blending={AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function SolarFlares({
  radius,
}: SolarFlaresProps) {
  const groupRef = useRef<Group>(null);

  const flares = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => ({
        angle:
          (index / 12) * Math.PI * 2,

        height:
          radius * (0.08 + Math.random() * 0.25),

        width:
          0.15 + Math.random() * 0.4,

        offset:
          Math.random() * Math.PI * 2,

        tilt:
          (Math.random() - 0.5) * Math.PI,
      })),
    [radius]
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y +=
        delta * 0.015;
    }
  });

  return (
    <group ref={groupRef}>
      {flares.map((flare, index) => (
        <Flare
          key={index}
          radius={radius}
          {...flare}
        />
      ))}
    </group>
  );
}