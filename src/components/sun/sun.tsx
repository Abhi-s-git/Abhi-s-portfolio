"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh, ShaderMaterial } from "three";

import SolarCorona from "./solar_corona";


import {
  sunVertexShader,
  sunFragmentShader,
} from "../../shaders/sun_shader";

interface SunProps {
  radius?: number;
  position?: [number, number, number];
}

export default function Sun({
  radius = 2.5,
  position = [0, 0, 0],
}: SunProps) {
  const meshRef = useRef<Mesh>(null);

  const materialRef = useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: {
        value: 0,
      },
    }),
    []
  );

  useFrame(({ clock }, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value =
        clock.getElapsedTime();
    }

    if (meshRef.current) {
      meshRef.current.rotation.y +=
        delta * 0.025;
    }
  });

  return (
    <group position={position}>
      {/* HDR animated solar surface */}
      <mesh ref={meshRef}>
        <sphereGeometry
          args={[radius, 96, 96]}
        />

        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={sunVertexShader}
          fragmentShader={sunFragmentShader}
          toneMapped={false}
        />
      </mesh>

      {/* Solar atmosphere */}
      <SolarCorona radius={radius} />

      {/* Animated solar prominences */}

    </group>
  );
}