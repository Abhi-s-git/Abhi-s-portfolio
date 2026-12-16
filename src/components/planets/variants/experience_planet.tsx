"use client";

import { useMemo, useRef } from "react";

import { useFrame } from "@react-three/fiber";

import {
  Vector3,
  type Mesh,
  type ShaderMaterial,
} from "three";

import { PLANETS } from "../../../data/planets";

import {
  futuristicPlanetVertexShader,
  futuristicPlanetFragmentShader,
} from "../../../shaders/futuristic_planet_shader";

export default function ExperiencePlanet() {
  const config = PLANETS.find(
    (planet) => planet.id === "experience"
  )!;

  const meshRef = useRef<Mesh>(null);

  const materialRef =
    useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: {
        value: 0,
      },

      uSunPosition: {
        value: new Vector3(0, 0, 0),
      },
    }),
    []
  );

  useFrame(({ clock }, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y +=
        delta * config.rotationSpeed;
    }

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value =
        clock.getElapsedTime();
    }
  });

  return (
    <group
      position={config.position}
      name={`planet-${config.id}`}
    >
      <group
        rotation={[0, 0, config.axialTilt]}
      >
        <mesh ref={meshRef}>
          <sphereGeometry
            args={[
              config.radius,
              96,
              96,
            ]}
          />

          <shaderMaterial
            ref={materialRef}
            uniforms={uniforms}
            vertexShader={
              futuristicPlanetVertexShader
            }
            fragmentShader={
              futuristicPlanetFragmentShader
            }
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}