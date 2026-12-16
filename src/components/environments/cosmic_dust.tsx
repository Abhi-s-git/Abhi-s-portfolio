"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Points } from "three";

const PARTICLE_COUNT = 1800;

export default function CosmicDust() {
  const pointsRef = useRef<Points>(null);

  const positions = useMemo(() => {
    const particles = new Float32Array(
      PARTICLE_COUNT * 3
    );

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const index = i * 3;

      particles[index] =
        (Math.random() - 0.5) * 120;

      particles[index + 1] =
        (Math.random() - 0.5) * 80;

      particles[index + 2] =
        (Math.random() - 0.5) * 120;
    }

    return particles;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.008;
      pointsRef.current.rotation.x += delta * 0.002;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#B8C9E8"
        size={0.045}
        transparent
        opacity={0.15}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}