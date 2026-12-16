"use client";

import {
  EffectComposer,
  Bloom,
} from "@react-three/postprocessing";

import { BlendFunction } from "postprocessing";

export default function UniverseEffects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.65}
        luminanceThreshold={1.0}
        luminanceSmoothing={0.35}
        mipmapBlur
        radius={0.8}
        blendFunction={BlendFunction.ADD}
      />
    </EffectComposer>
  );
}