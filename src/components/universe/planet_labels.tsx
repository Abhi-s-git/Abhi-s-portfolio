"use client";

import { useEffect, useMemo } from "react";

import { useFrame } from "@react-three/fiber";

import * as THREE from "three";

import { PLANETS } from "../../data/planets";

import {
  updatePlanetLabel,
  hidePlanetLabels,
} from "../../lib/planet_label_projection";

import {
  useTransitionStore,
} from "../../stores/transition_store";

export default function PlanetLabels() {
  const worldPosition = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const projectedPosition = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const cameraSpacePosition = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const cameraPosition = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const direction = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const intersection = useMemo(
    () => new THREE.Vector3(),
    []
  );

  const ray = useMemo(
    () => new THREE.Ray(),
    []
  );

  const occlusionSpheres = useMemo(
    () => [
      new THREE.Sphere(
        new THREE.Vector3(0, 0, 0),
        3.2
      ),

      ...PLANETS.map(
        (planet) =>
          new THREE.Sphere(
            new THREE.Vector3(...planet.position),
            planet.radius
          )
      ),
    ],
    []
  );

  useEffect(() => {
    return () => {
      hidePlanetLabels();
    };
  }, []);

  useFrame(({ camera, size }) => {
    const fadeProgress =
      useTransitionStore.getState().fadeProgress;

    if (fadeProgress >= 0.98) {
      hidePlanetLabels();
      return;
    }

    camera.updateMatrixWorld();

    camera.getWorldPosition(cameraPosition);

    for (const planet of PLANETS) {
      // Label position in 3D space

      worldPosition.set(
        planet.position[0],
        planet.position[1] + planet.radius + 0.85,
        planet.position[2]
      );

      // Check whether the label is behind the camera

      cameraSpacePosition
        .copy(worldPosition)
        .applyMatrix4(camera.matrixWorldInverse);

      const behindCamera =
        cameraSpacePosition.z >= 0;

      // Convert 3D coordinates into screen coordinates

      projectedPosition
        .copy(worldPosition)
        .project(camera);

      const outsideViewport =
        Math.abs(projectedPosition.x) > 1.15 ||
        Math.abs(projectedPosition.y) > 1.15 ||
        projectedPosition.z < -1 ||
        projectedPosition.z > 1;

      if (behindCamera || outsideViewport) {
        updatePlanetLabel(planet.id, {
          x: 0,
          y: 0,
          scale: 1,
          visible: false,
        });

        continue;
      }

      const x =
        (projectedPosition.x * 0.5 + 0.5) *
        size.width;

      const y =
        (-projectedPosition.y * 0.5 + 0.5) *
        size.height;

      // Distance-based scaling

      const distance =
        cameraPosition.distanceTo(worldPosition);

      const fov =
        camera instanceof THREE.PerspectiveCamera
          ? camera.fov
          : 45;

      const scale = THREE.MathUtils.clamp(
        18 /
          (
            2 *
            Math.tan(
              THREE.MathUtils.degToRad(fov / 2)
            ) *
            distance
          ),
        0.35,
        1.8
      );

      // Check whether the sun or another planet
      // obstructs the label.

      direction
        .subVectors(worldPosition, cameraPosition)
        .normalize();

      ray.set(cameraPosition, direction);

      let occluded = false;

      for (const sphere of occlusionSpheres) {
        const hit = ray.intersectSphere(
          sphere,
          intersection
        );

        if (
          hit &&
          cameraPosition.distanceTo(intersection) <
            distance - 0.05
        ) {
          occluded = true;
          break;
        }
      }

      updatePlanetLabel(planet.id, {
        x,
        y,
        scale,
        visible: !occluded,
      });
    }
  });

  return null;
}