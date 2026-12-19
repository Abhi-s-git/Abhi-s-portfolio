"use client";

import Nebula from "./nebula";
import StarField from "./star_field";
import CosmicDust from "./cosmic_dust";
import AsteroidField from "./asteroid_field";
import ShootingStars from "./shooting_stars";

import BlackHole from "./black_hole";
import DistantGalaxies from "./distant_galaxies";
import MilkyWay from "./milky_way";

export default function SpaceBackground() {
  return (
    <group name="space-background">

      {/* Pure black deep space */}
      <color
        attach="background"
        args={["#000000"]}
      />

      {/* Subtle cosmic clouds */}
      <Nebula />

      {/* Surrounding galactic environment */}
      <MilkyWay
        radius={340}
        intensity={0.65}
        rotation={[0.35, 0.4, -0.45]}
      />

      {/* Deep-space stars */}
      <StarField />

      {/* Distant spiral galaxies */}
      <DistantGalaxies />

      {/* Supermassive black hole */}
    <BlackHole
    position={[320, 160, -450]}
    size={110}
    intensity={0.75}
    />

      {/* Floating cosmic particles */}
      <CosmicDust />

      {/* Asteroid environment */}
      <AsteroidField />

      {/* Occasional shooting stars */}
      <ShootingStars />

    </group>
  );
}