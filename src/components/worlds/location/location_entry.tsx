"use client";

import { Suspense, useEffect, useRef, useState } from "react";

import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import * as THREE from "three";

import { LOCATION } from "../../../data/location";

const ENTRY_DURATION = 7;

const DESTINATIONS = [
  
  {
    name: "Mysore",
    subtitle: "The Royal City",
    time: 4.8,
  },
];

interface LocationEntryProps {
  onComplete: () => void;
}

interface GeographicEarthProps {
  elapsed: number;
}

function geographicPosition(
  latitude: number,
  longitude: number,
  radius: number
) {
  const phi = THREE.MathUtils.degToRad(90 - latitude);

  const theta = THREE.MathUtils.degToRad(
    longitude + 180
  );

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function GeographicEarth({
  elapsed,
}: GeographicEarthProps) {
  const texture = useTexture(
    "/textures/planets/earth_surface.jpg"
  );

  const earthRef = useRef<THREE.Group>(null);

  const target = geographicPosition(
    LOCATION.coordinates.latitude,
    LOCATION.coordinates.longitude,
    1
  ).normalize();

  const startDirection = new THREE.Vector3(
    0,
    0.35,
    1
  ).normalize();

  useFrame(({ camera }) => {
    const progress = THREE.MathUtils.clamp(
      elapsed / 5.8,
      0,
      1
    );

    const eased =
      progress * progress * (3 - 2 * progress);

    const direction = startDirection
      .clone()
      .lerp(target, eased)
      .normalize();

    const distance = THREE.MathUtils.lerp(
      5.8,
      1.3,
      eased
    );

    camera.position.copy(
      direction.multiplyScalar(distance)
    );

    camera.lookAt(0, 0, 0);
  });

  const markerPosition = geographicPosition(
    LOCATION.coordinates.latitude,
    LOCATION.coordinates.longitude,
    1.012
  );

  return (
    <group ref={earthRef}>

      {/* Earth surface */}

      <mesh>
        <sphereGeometry args={[1, 96, 96]} />

        <meshStandardMaterial
          map={texture}
          roughness={0.85}
          metalness={0}
        />
      </mesh>

      {/* Atmospheric glow */}

      <mesh>
        <sphereGeometry args={[1.025, 64, 64]} />

        <meshBasicMaterial
          color="#60A5FA"
          transparent
          opacity={0.07}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Mysore destination marker */}

      {elapsed >= 4.5 && (
        <mesh position={markerPosition}>
          <sphereGeometry args={[0.008, 16, 16]} />

          <meshBasicMaterial
            color="#FFD76A"
            toneMapped={false}
          />
        </mesh>
      )}

    </group>
  );
}

export default function LocationEntry({
  onComplete,
}: LocationEntryProps) {
  const [elapsed, setElapsed] = useState(0);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const startTime = performance.now();

    let frameId = 0;

    function update(now: number) {
      const seconds = (now - startTime) / 1000;

      setElapsed(
        Math.min(seconds, ENTRY_DURATION)
      );

      if (seconds >= ENTRY_DURATION) {
        onComplete();
        return;
      }

      frameId = requestAnimationFrame(update);
    }

    frameId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [onComplete, reducedMotion]);



  const progress = Math.min(
    elapsed / ENTRY_DURATION,
    1
  );

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{
        opacity: elapsed >= 6 ? 0 : 1,
      }}
      transition={{ duration: 1 }}
      className="
        fixed inset-0 z-[200]
        overflow-hidden bg-[#020408]
      "
    >
      {/* 3D geographic scene */}

      <div className="absolute inset-0">
        <Canvas
          camera={{
            position: [0, 2, 5.8],
            fov: 42,
            near: 0.01,
            far: 100,
          }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: false,
          }}
        >
          <color
            attach="background"
            args={["#020408"]}
          />

          <ambientLight intensity={1.1} />

          <directionalLight
            position={[5, 3, 5]}
            intensity={2}
          />

          <Suspense fallback={null}>
            <GeographicEarth elapsed={elapsed} />
          </Suspense>

        </Canvas>
      </div>

      {/* Cinematic shading */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-b
          from-black/60 via-transparent to-black/90
        "
      />

      {/* Top geographic label */}

      <div
        className="
          absolute left-6 top-8
          md:left-12 md:top-12
        "
      >
        <p
          className="
            text-[10px] uppercase
            tracking-[0.35em] text-[#D4AF37]
          "
        >
          Geographic Navigation
        </p>

        <p className="mt-3 font-mono text-xs text-white/40">
          Destination · Mysuru
        </p>
      </div>

      {/* Skip animation */}

      <button
        type="button"
        onClick={onComplete}
        className="
          absolute right-6 top-8 z-20
          rounded-full border border-white/15
          bg-black/30 px-5 py-3
          text-xs text-white/70
          backdrop-blur-md
          transition-colors hover:text-white
          md:right-12 md:top-12
        "
      >
        Skip Intro →
      </button>

      {/* Animated destination labels */}

      {/* Final destination reveal */}

<div
  className="
    absolute inset-x-0 bottom-[15%]
    px-6 text-center
  "
>
  <AnimatePresence>
    {elapsed >= 4.8 && (
      <motion.div
        key="mysore"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
      >
        <p
          className="
            mb-4 text-[10px] uppercase
            tracking-[0.4em] text-[#D4AF37]
          "
        >
          The Royal City
        </p>

        <h2
          className="
            font-serif uppercase
            text-[clamp(3rem,9vw,8rem)]
            tracking-wider text-[#F5E6C8]
          "
        >
          Mysore
        </h2>

        <p
          className="
            mt-5 font-mono text-xs
            tracking-widest text-[#D4AF37]
          "
        >
          {LOCATION.coordinates.latitude}° N
          {" · "}
          {LOCATION.coordinates.longitude}° E
        </p>
      </motion.div>
    )}
  </AnimatePresence>
</div>
      {/* Progress bar */}

      <div
        className="
          absolute inset-x-6 bottom-10
          mx-auto max-w-md md:inset-x-12
        "
      >
        <div
          className="
            mb-3 flex justify-between
            font-mono text-[10px] text-white/40
          "
        >
          <span>LOCATING DESTINATION</span>

          <span>
            {Math.round(progress * 100)}%
          </span>
        </div>

        <div className="h-px overflow-hidden bg-white/15">
          <div
            className="
              h-full bg-[#D4AF37]
              shadow-[0_0_10px_#D4AF37]
            "
            style={{
              width: `${progress * 100}%`,
            }}
          />
        </div>
      </div>

    </motion.div>
  );
}