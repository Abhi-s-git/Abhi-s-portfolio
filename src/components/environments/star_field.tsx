"use client";

import { Stars } from "@react-three/drei";

export default function StarField() {
  return (
    <>
      {/* Distant background stars */}
      <Stars
        radius={180}
        depth={60}
        count={8000}
        factor={3}
        saturation={0}
        fade
        speed={0.3}
      />

      {/* Medium-distance stars */}
      <Stars
        radius={100}
        depth={40}
        count={2500}
        factor={2.5}
        saturation={0.3}
        fade
        speed={0.15}
      />

      {/* Brighter foreground stars */}
      <Stars
        radius={70}
        depth={20}
        count={500}
        factor={4}
        saturation={0.1}
        fade
        speed={0.1}
      />
    </>
  );
}