"use client";

import { useEffect } from "react";

import { useThree } from "@react-three/fiber";

import { Vector3 } from "three";

import type {
  OrbitControls as OrbitControlsImpl,
} from "three-stdlib";

import gsap from "gsap";

import { PLANETS } from "../../data/planets";

import {
  useNavigationStore,
} from "../../stores/navigation_store";

import {
  useInteractionStore,
} from "../../stores/interaction_store";

import {
  useTransitionStore,
} from "../../stores/transition_store";

export default function PlanetTravel() {
  const { camera, controls } = useThree();

  useEffect(() => {
    if (!controls) return;

    const orbitControls =
      controls as OrbitControlsImpl;

    let timeline: gsap.core.Timeline | null = null;

    let previousControlsEnabled = true;

    function travelToPlanet() {
      const navigation =
        useNavigationStore.getState();

      const transition =
        useTransitionStore.getState();

      if (
        navigation.status !== "selected" ||
        !navigation.selectedPlanet ||
        timeline
      ) {
        return;
      }

      const planet = PLANETS.find(
        (item) =>
          item.id === navigation.selectedPlanet
      );

      if (!planet) return;

      transition.resetTransition();

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const startPosition =
        camera.position.clone();

      const planetPosition =
        new Vector3(...planet.position);

      const approachDirection = startPosition
        .clone()
        .sub(planetPosition);

      if (
        approachDirection.lengthSq() < 0.0001
      ) {
        approachDirection.set(0, 0, 1);
      }

      approachDirection.normalize();

      // Initial arrival point

      const arrivalPosition = planetPosition
        .clone()
        .addScaledVector(
          approachDirection,
          planet.radius * 2.8
        );

      // Final position just outside the surface

      const surfacePosition = planetPosition
        .clone()
        .addScaledVector(
          approachDirection,
          planet.radius * 1.12
        );

      previousControlsEnabled =
        orbitControls.enabled;

      const previousMinDistance =
        orbitControls.minDistance;

      orbitControls.enabled = false;

      // Temporarily allow the cinematic approach.

      orbitControls.minDistance = 0.01;

      navigation.setStatus("travelling");

      useInteractionStore
        .getState()
        .setHoveredPlanet(null);

      const progress = {
        entry: 0,
        fade: 0,
      };

      function completeEntry() {
        timeline = null;

        useTransitionStore
          .getState()
          .setEntryComplete(true);

        // Restore normal controls when the
        // universe is reset or unmounted.
      }

      // Reduced-motion transition

      if (reducedMotion) {
        navigation.setStatus("arriving");

        timeline = gsap.timeline({
          onComplete: completeEntry,
        });

        timeline.to(progress, {
          fade: 1,

          duration: 0.25,

          onUpdate: () => {
            transition.setFadeProgress(
              progress.fade
            );
          },
        });

        timeline.call(() => {
          camera.position.copy(
            surfacePosition
          );

          orbitControls.target.copy(
            planetPosition
          );

          orbitControls.update();
        });

        return;
      }

      timeline = gsap.timeline({
        onUpdate: () => {
          orbitControls.update();
        },

        onComplete: completeEntry,
      });

      // Stage 1: Target acquisition

      timeline.to(
        orbitControls.target,
        {
          x: planetPosition.x,

          y: planetPosition.y,

          z: planetPosition.z,

          duration: 0.8,

          ease: "power2.inOut",
        }
      );

      // Stage 2: Space travel

      timeline.to(
        camera.position,
        {
          x: arrivalPosition.x,

          y: arrivalPosition.y,

          z: arrivalPosition.z,

          duration: 3.2,

          ease: "power3.inOut",
        }
      );

      // Stage 3: Atmospheric entry

      timeline.call(() => {
        navigation.setStatus("arriving");
      });

      timeline.addLabel("atmosphericEntry");

      timeline.to(
        progress,
        {
          entry: 1,

          duration: 1.5,

          ease: "none",

          onUpdate: () => {
            transition.setEntryProgress(
              progress.entry
            );
          },
        },
        "atmosphericEntry"
      );

      // Stage 4: Surface approach

      timeline.to(
        camera.position,
        {
          x: surfacePosition.x,

          y: surfacePosition.y,

          z: surfacePosition.z,

          duration: 1.5,

          ease: "power2.inOut",
        },
        "atmosphericEntry"
      );

      // Stage 5: World transition

      timeline.to(
        progress,
        {
          fade: 1,

          duration: 0.5,

          ease: "power2.inOut",

          onUpdate: () => {
            transition.setFadeProgress(
              progress.fade
            );
          },
        },
        "atmosphericEntry+=1.0"
      );

      // Restore the original distance setting
      // only after leaving or resetting the journey.

      restoreControls = () => {
        orbitControls.minDistance =
          previousMinDistance;

        orbitControls.enabled =
          previousControlsEnabled;
      };
    }

    let restoreControls = () => {};

    const unsubscribe =
      useNavigationStore.subscribe(
        (state, previousState) => {
          if (
            state.status === "idle" &&
            previousState.status !== "idle"
          ) {
            timeline?.kill();

            timeline = null;

            restoreControls();

            useTransitionStore
              .getState()
              .resetTransition();

            return;
          }

          if (
            state.status === "selected" &&
            (
              previousState.status !== "selected" ||
              previousState.selectedPlanet !==
                state.selectedPlanet
            )
          ) {
            travelToPlanet();
          }
        }
      );

    travelToPlanet();

    return () => {
      unsubscribe();

      timeline?.kill();

      restoreControls();

      useTransitionStore
        .getState()
        .resetTransition();
    };
  }, [camera, controls]);

  return null;
}