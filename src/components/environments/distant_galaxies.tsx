"use client";

import SpiralGalaxy from "./spiral_galaxy";

export default function DistantGalaxies() {
  return (
    <group name="distant-galaxies">

      {/* Galaxy 01 — Distant upper-left */}
      <SpiralGalaxy
        position={[-145, 85, -240]}
        rotation={[1.15, 0.4, -0.45]}
        radius={32}
        count={18000}
        branches={4}
        spin={1.25}
        randomness={0.25}
        rotationSpeed={0.003}
        innerColor="#FFE1B5"
        outerColor="#729AFF"
        intensity={0.45}
        particleSize={1.2}
        seed={42}
      />

      {/* Galaxy 02 — Far-right region */}
      <SpiralGalaxy
        position={[190, -55, -230]}
        rotation={[0.65, 0.8, 0.9]}
        radius={40}
        count={18000}
        branches={3}
        spin={1.4}
        randomness={0.28}
        rotationSpeed={-0.002}
        innerColor="#FFF0CC"
        outerColor="#A9B8E8"
        intensity={0.5}
        particleSize={1.3}
        seed={87}
      />

      {/* Galaxy 03 — Behind the initial camera */}
      <SpiralGalaxy
        position={[-170, 60, 180]}
        rotation={[0.9, 0.5, 1.2]}
        radius={35}
        count={15000}
        branches={5}
        spin={1.6}
        randomness={0.3}
        rotationSpeed={0.002}
        innerColor="#FFF2D6"
        outerColor="#8799D8"
        intensity={0.45}
        particleSize={1.2}
        seed={135}
      />

      {/* Galaxy 04 — Opposite side of the universe */}
      <SpiralGalaxy
        position={[160, -90, 210]}
        rotation={[1.3, -0.5, 0.7]}
        radius={28}
        count={12000}
        branches={3}
        spin={1.2}
        randomness={0.3}
        rotationSpeed={-0.002}
        innerColor="#FFD5AC"
        outerColor="#B8C7FF"
        intensity={0.4}
        particleSize={1.1}
        seed={256}
      />

    </group>
  );
}