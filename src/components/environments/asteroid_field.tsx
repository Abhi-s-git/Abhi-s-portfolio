"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  InstancedMesh,
  Object3D,
  DodecahedronGeometry,
} from "three";

const ASTEROID_COUNT = 180;

export default function AsteroidField() {
  const meshRef = useRef<InstancedMesh>(null);

  const dummy = useMemo(() => new Object3D(), []);

  const geometry = useMemo(() => {
    const geo = new DodecahedronGeometry(1, 1);
    const positions = geo.attributes.position;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const distortion =
        1 + Math.sin(x * 8 + y * 5 + z * 7) * 0.18;

      positions.setXYZ(
        i,
        x * distortion,
        y * distortion,
        z * distortion
      );
    }

    geo.computeVertexNormals();

    return geo;
  }, []);

  const asteroids = useMemo(() => {
    return Array.from(
      { length: ASTEROID_COUNT },
      () => ({
        angle: Math.random() * Math.PI * 2,
        radius: 14 + Math.random() * 16,
        height: (Math.random() - 0.5) * 5,
        size: 0.05 + Math.random() * 0.18,
        speed: 0.008 + Math.random() * 0.015,
        rotationX: Math.random() * Math.PI,
        rotationY: Math.random() * Math.PI,
        rotationSpeed: 0.1 + Math.random() * 0.3,
      })
    );
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    asteroids.forEach((asteroid, index) => {
      asteroid.angle += delta * asteroid.speed;

      asteroid.rotationX +=
        delta * asteroid.rotationSpeed;

      asteroid.rotationY +=
        delta * asteroid.rotationSpeed * 0.6;

      dummy.position.set(
        Math.cos(asteroid.angle) * asteroid.radius,
        asteroid.height,
        Math.sin(asteroid.angle) * asteroid.radius
      );

      dummy.rotation.set(
        asteroid.rotationX,
        asteroid.rotationY,
        0
      );

      dummy.scale.set(
        asteroid.size,
        asteroid.size * 0.8,
        asteroid.size * 1.2
      );

      dummy.updateMatrix();

      meshRef.current!.setMatrixAt(
        index,
        dummy.matrix
      );
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined, ASTEROID_COUNT]}
      frustumCulled={false}
    >
      <meshStandardMaterial
        color="#777078"
        roughness={0.95}
        metalness={0.1}
        flatShading
      />
    </instancedMesh>
  );
}