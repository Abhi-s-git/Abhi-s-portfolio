"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  Group,
  Vector3,
} from "three";

export default function ShootingStars() {
  const groupRef = useRef<Group>(null);

  const direction = useMemo(
    () => new Vector3(1, -0.35, 0).normalize(),
    []
  );

  const state = useRef({
    active: false,
    timer: 0,
    nextSpawn: 3,
    lifetime: 0,
    duration: 1.2,
  });

  useFrame((_, delta) => {
    const group = groupRef.current;

    if (!group) return;

    const current = state.current;

    if (!current.active) {
      current.timer += delta;

      if (current.timer >= current.nextSpawn) {
        current.active = true;
        current.timer = 0;
        current.lifetime = 0;

        group.position.set(
          -45 + Math.random() * 25,
          15 + Math.random() * 20,
          -35 - Math.random() * 30
        );

        group.visible = true;
      }

      return;
    }

    current.lifetime += delta;

    group.position.addScaledVector(
      direction,
      delta * 45
    );

    if (current.lifetime >= current.duration) {
      group.visible = false;

      current.active = false;
      current.nextSpawn = 4 + Math.random() * 7;
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Bright shooting star head */}
      <mesh>
        <sphereGeometry args={[0.075, 12, 12]} />

        <meshBasicMaterial
          color="#FFFFFF"
          toneMapped={false}
        />
      </mesh>

      {/* Shooting star trail */}
      <mesh
        position={[-1.4, 0.49, 0]}
        rotation={[0, 0, -0.337]}
      >
        <planeGeometry args={[3, 0.035]} />

        <meshBasicMaterial
          color="#B9D7FF"
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Secondary glow */}
      <mesh>
        <sphereGeometry args={[0.16, 12, 12]} />

        <meshBasicMaterial
          color="#8BBEFF"
          transparent
          opacity={0.15}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>
    </group>
  );
}