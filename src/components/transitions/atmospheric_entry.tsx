"use client";

import { useMemo, useRef } from "react";

import { useFrame } from "@react-three/fiber";

import {
  Color,
  ShaderMaterial,
  AdditiveBlending,
} from "three";

import { PLANETS } from "../../data/planets";

import {
  useNavigationStore,
} from "../../stores/navigation_store";

import {
  useTransitionStore,
} from "../../stores/transition_store";

import {
  atmosphericEntryVertexShader,
  atmosphericEntryFragmentShader,
} from "../../shaders/atmospheric_entry_shader";

export default function AtmosphericEntry() {
  const materialRef = useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: {
        value: 0,
      },

      uProgress: {
        value: 0,
      },

      uAspect: {
        value: 1,
      },

      uColor: {
        value: new Color("#FF9D50"),
      },
    }),
    []
  );

  const isArriving = useNavigationStore(
    (state) => state.status === "arriving"
  );

  useFrame(({ clock, size }) => {
    const material = materialRef.current;

    if (!material) return;

    const transition =
      useTransitionStore.getState();

    const navigation =
      useNavigationStore.getState();

    const planet = PLANETS.find(
      (item) =>
        item.id === navigation.selectedPlanet
    );

    material.uniforms.uTime.value =
      clock.getElapsedTime();

    material.uniforms.uProgress.value =
      transition.entryProgress;

    material.uniforms.uAspect.value =
      size.width / Math.max(size.height, 1);

    if (planet) {
      material.uniforms.uColor.value.set(
        planet.atmosphereColor
      );
    }
  });

  if (!isArriving) return null;

  return (
    <mesh
      name="atmospheric-entry"
      frustumCulled={false}
      renderOrder={1000}
      raycast={() => null}
    >
      <planeGeometry args={[2, 2]} />

      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={
          atmosphericEntryVertexShader
        }
        fragmentShader={
          atmosphericEntryFragmentShader
        }
        transparent
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
        blending={AdditiveBlending}
      />
    </mesh>
  );
}