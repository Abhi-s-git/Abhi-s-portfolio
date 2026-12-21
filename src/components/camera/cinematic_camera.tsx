"use client";
import {
  useNavigationStore,
} from "../../stores/navigation_store";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useFrame, useThree } from "@react-three/fiber";

import { OrbitControls } from "@react-three/drei";

import type {
  OrbitControls as OrbitControlsImpl,
} from "three-stdlib";

import { Vector3 } from "three";

import gsap from "gsap";

const HOME_POSITION = new Vector3(-10, 5, 65);

const HOME_TARGET = new Vector3(-10, 0, 0);

const OPENING_POSITION = new Vector3(-14, 9, 85);

export default function CinematicCamera() {
  const controlsRef =
    useRef<OrbitControlsImpl>(null);

  const { camera } = useThree();

  const [ready, setReady] = useState(false);

  const openingComplete = useRef(false);

  const userInteracting = useRef(false);

  const lastInteraction = useRef(0);

  const idleOffset = useRef(new Vector3());

  const nextOffset = useRef(new Vector3());

  const reducedMotion = useRef(false);


  // Cinematic opening sequence
  useEffect(() => {
    const controls = controlsRef.current;

    if (!controls) return;

    openingComplete.current = false;

    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    controls.target.copy(HOME_TARGET);

    if (reducedMotion.current) {
      camera.position.copy(HOME_POSITION);

      controls.update();

      openingComplete.current = true;

      setReady(true);

      return;
    }

    camera.position.copy(OPENING_POSITION);

    controls.update();

    const animation = gsap.to(camera.position, {
      x: HOME_POSITION.x,
      y: HOME_POSITION.y,
      z: HOME_POSITION.z,

      duration: 3.5,


    
      ease: "power2.inOut",

      onUpdate: () => {
        controls.update();
      },

      onComplete: () => {
        openingComplete.current = true;

        lastInteraction.current =
          performance.now();

        setReady(true);
        const status =
  useNavigationStore.getState().status;

if (status === "travelling") {
  controls.enabled = false;
}
      },
    });

    return () => {
      animation.kill();
    };
  }, [camera]);

  // Subtle idle camera movement
  useFrame(({ clock }, delta) => {
    const controls = controlsRef.current;
    const navigationStatus =
  useNavigationStore.getState().status;

if (
  navigationStatus === "travelling" ||
  navigationStatus === "arriving"
) {
  return;
}

    if (!controls) return;

    if (!openingComplete.current) return;

    if (reducedMotion.current) return;

    if (userInteracting.current) return;

    const inactiveDuration =
      performance.now() -
      lastInteraction.current;

    // Wait before enabling idle motion
    if (inactiveDuration < 2500) return;

    const time = clock.getElapsedTime();

    nextOffset.current.set(
      Math.sin(time * 0.12) * 0.3,
      Math.cos(time * 0.09) * 0.18,
      Math.sin(time * 0.08) * 0.12
    );

    // Remove previous offset
    camera.position.sub(idleOffset.current);

    // Smoothly calculate the new offset
    idleOffset.current.lerp(
      nextOffset.current,
      1 - Math.exp(-delta * 2)
    );

    // Apply cinematic movement
    camera.position.add(idleOffset.current);

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault

      enabled={ready}

      target={[-10, 0, 0]}

      enableDamping
      dampingFactor={0.055}

      enableRotate
      rotateSpeed={0.45}

      enableZoom
      zoomSpeed={0.65}

      enablePan={false}

      minDistance={8}
      maxDistance={120}

      minPolarAngle={0.05}
      maxPolarAngle={Math.PI - 0.05}

      onStart={() => {
        userInteracting.current = true;

        idleOffset.current.set(0, 0, 0);
      }}

      onEnd={() => {
        userInteracting.current = false;

        lastInteraction.current =
          performance.now();
      }}
    />
  );
}