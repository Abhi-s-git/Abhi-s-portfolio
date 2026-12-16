"use client";

import { useEffect, useMemo } from "react";

import {
  DoubleSide,
  RingGeometry,
  Vector3,
} from "three";

import type { Texture } from "three";

interface PlanetRingsProps {
  radius: number;
  texture: Texture;
  innerRadius?: number;
  outerRadius?: number;
  opacity?: number;
}

export default function PlanetRings({
  radius,
  texture,
  innerRadius = 1.3,
  outerRadius = 2.3,
  opacity = 0.9,
}: PlanetRingsProps) {
  const geometry = useMemo(() => {
    const inner = radius * innerRadius;
    const outer = radius * outerRadius;

    const ringGeometry = new RingGeometry(
      inner,
      outer,
      256,
      32
    );

    const positions =
      ringGeometry.attributes.position;

    const uv = ringGeometry.attributes.uv;

    const vertex = new Vector3();

    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i);

      const distance = vertex.length();

      const radialPosition =
        (distance - inner) / (outer - inner);

      uv.setXY(i, radialPosition, 0.5);
    }

    uv.needsUpdate = true;

    return ringGeometry;
  }, [radius, innerRadius, outerRadius]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <mesh
      geometry={geometry}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <meshStandardMaterial
        map={texture}
        color="#FFFFFF"
        side={DoubleSide}
        transparent
        opacity={opacity}
        alphaTest={0.02}
        depthWrite={false}
        roughness={0.95}
        metalness={0}
      />
    </mesh>
  );
}