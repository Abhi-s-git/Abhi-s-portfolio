"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import UniverseScene from "./universe_scene";

export default function UniverseCanvas() {
  return (
    <div className="fixed inset-0 h-full w-full bg-[#02030A]">
      <Canvas
        camera={{
        position: [-14, 9, 85],
        fov: 45,
        near: 0.1,
        far: 1500,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        fallback={
          <div className="flex h-full items-center justify-center text-white">
            Your browser does not support WebGL.
          </div>
        }
      >
        <Suspense fallback={null}>
          <UniverseScene />
        </Suspense>
      </Canvas>
    </div>
  );
}