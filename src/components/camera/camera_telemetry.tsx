"use client";

import { useRef } from "react";

import { useFrame } from "@react-three/fiber";

import { Vector3, MathUtils } from "three";

import { useCameraStore } from "../../stores/camera_store";

export default function CameraTelemetry() {
  const direction = useRef(new Vector3());

  const elapsed = useRef(0);

  useFrame(({ camera }, delta) => {
    elapsed.current += delta;

    // Update telemetry 20 times per second.
    if (elapsed.current < 0.05) return;

    elapsed.current = 0;

    camera.getWorldDirection(direction.current);

    const heading =
      (
        MathUtils.radToDeg(
          Math.atan2(
            direction.current.x,
            -direction.current.z
          )
        ) + 360
      ) % 360;

    const elevation = MathUtils.radToDeg(
      Math.asin(
        MathUtils.clamp(direction.current.y, -1, 1)
      )
    );

    const distance = camera.position.length();

    useCameraStore.getState().updateTelemetry({
      heading,
      elevation,
      distance,
    });
  });

  return null;
}