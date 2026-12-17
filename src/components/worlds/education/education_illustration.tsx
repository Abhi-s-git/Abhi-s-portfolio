"use client";

import { Suspense, useRef } from "react";

import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";

import * as THREE from "three";

const GOLD = "#E6C88B";
const DARK = "#17171D";

interface AnimationProps {
  reducedMotion: boolean;
}

/* ----------------------------------------
   Graduation Cap
---------------------------------------- */

function GraduationCap({
  reducedMotion,
}: AnimationProps) {
  const capRef = useRef<THREE.Group>(null);
  const tasselRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!capRef.current) return;

    const time = state.clock.elapsedTime;

    if (reducedMotion) {
      capRef.current.position.y = 0;
      capRef.current.rotation.set(0.08, -0.4, -0.08);

      if (tasselRef.current) {
        tasselRef.current.rotation.z = 0;
      }

      return;
    }

    capRef.current.position.y =
      Math.sin(time * 0.8) * 0.13;

    capRef.current.rotation.y = THREE.MathUtils.damp(
      capRef.current.rotation.y,
      -0.4 + Math.sin(time * 0.35) * 0.25
        + state.pointer.x * 0.2,
      3,
      delta
    );

    capRef.current.rotation.x = THREE.MathUtils.damp(
      capRef.current.rotation.x,
      0.08 + state.pointer.y * 0.12,
      3,
      delta
    );

    capRef.current.rotation.z =
      -0.08 + Math.sin(time * 0.6) * 0.035;

    if (tasselRef.current) {
      tasselRef.current.rotation.z =
        Math.sin(time * 1.2) * 0.12;
    }
  });

  return (
    <group
      ref={capRef}
      rotation={[0.08, -0.4, -0.08]}
    >

      {/* Main cap body */}

      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry
          args={[0.63, 0.78, 0.65, 64]}
        />

        <meshStandardMaterial
          color={DARK}
          roughness={0.65}
          metalness={0.25}
        />
      </mesh>

      {/* Golden lower trim */}

      <mesh position={[0, -0.46, 0]}>
        <cylinderGeometry
          args={[0.78, 0.78, 0.045, 64]}
        />

        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Golden mortarboard edge */}

      <mesh
        position={[0, 0.22, 0]}
        rotation={[0, Math.PI / 4, 0]}
      >
        <boxGeometry args={[2.5, 0.13, 2.5]} />

        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Black mortarboard surface */}

      <mesh
        position={[0, 0.31, 0]}
        rotation={[0, Math.PI / 4, 0]}
      >
        <boxGeometry args={[2.43, 0.09, 2.43]} />

        <meshStandardMaterial
          color={DARK}
          roughness={0.5}
          metalness={0.3}
        />
      </mesh>

      {/* Golden center button */}

      <mesh position={[0, 0.39, 0]}>
        <sphereGeometry args={[0.09, 24, 24]} />

        <meshStandardMaterial
          color={GOLD}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Tassel cord across mortarboard */}

      <mesh
        position={[0.85, 0.375, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry
          args={[0.018, 0.018, 1.7, 12]}
        />

        <meshStandardMaterial
          color={GOLD}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>

      {/* Hanging tassel */}

      <group
        ref={tasselRef}
        position={[1.7, 0.37, 0]}
      >

        {/* Hanging cord */}

        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry
            args={[0.018, 0.018, 0.8, 12]}
          />

          <meshStandardMaterial
            color={GOLD}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>

        {/* Tassel knot */}

        <mesh position={[0, -0.82, 0]}>
          <sphereGeometry
            args={[0.065, 16, 16]}
          />

          <meshStandardMaterial
            color={GOLD}
            metalness={0.6}
            roughness={0.35}
          />
        </mesh>

        {/* Individual tassel strands */}

        {Array.from({ length: 16 }, (_, index) => {
          const angle =
            (index / 16) * Math.PI * 2;

          return (
            <mesh
              key={index}
              position={[
                Math.cos(angle) * 0.055,
                -1.02,
                Math.sin(angle) * 0.055,
              ]}
              rotation={[
                Math.sin(angle) * 0.08,
                0,
                -Math.cos(angle) * 0.08,
              ]}
            >
              <cylinderGeometry
                args={[0.009, 0.009, 0.35, 6]}
              />

              <meshStandardMaterial
                color={GOLD}
                roughness={0.5}
                metalness={0.3}
              />
            </mesh>
          );
        })}

      </group>

    </group>
  );
}

/* ----------------------------------------
   Orbital Rings
---------------------------------------- */

function OrbitalRings({
  reducedMotion,
}: AnimationProps) {
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ringsRef.current || reducedMotion) return;

    ringsRef.current.rotation.y += delta * 0.08;
    ringsRef.current.rotation.z += delta * 0.025;
  });

  return (
    <group ref={ringsRef}>

      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry
          args={[2.15, 0.008, 8, 128]}
        />

        <meshBasicMaterial
          color={GOLD}
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 3, 0.7, 0.4]}>
        <torusGeometry
          args={[2.45, 0.007, 8, 128]}
        />

        <meshBasicMaterial
          color={GOLD}
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[0.5, 0.9, 0.2]}>
        <torusGeometry
          args={[2.7, 0.006, 8, 128]}
        />

        <meshBasicMaterial
          color={GOLD}
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

    </group>
  );
}

/* ----------------------------------------
   Floating Particles
---------------------------------------- */

const PARTICLES = Array.from(
  { length: 36 },
  (_, index) => {
    const angle = index * 2.399963;

    const radius = 1.9 + (index % 7) * 0.18;

    return {
      position: [
        Math.cos(angle) * radius,
        Math.sin(index * 1.7) * 1.7,
        Math.sin(angle) * radius,
      ] as [number, number, number],

      size: 0.012 + (index % 4) * 0.006,
    };
  }
);

function FloatingParticles({
  reducedMotion,
}: AnimationProps) {
  const particlesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!particlesRef.current || reducedMotion) return;

    const time = state.clock.elapsedTime;

    particlesRef.current.rotation.y =
      time * 0.045;

    particlesRef.current.position.y =
      Math.sin(time * 0.4) * 0.08;
  });

  return (
    <group ref={particlesRef}>

      {PARTICLES.map((particle, index) => (
        <mesh
          key={index}
          position={particle.position}
        >
          <sphereGeometry
            args={[particle.size, 8, 8]}
          />

          <meshBasicMaterial
            color={GOLD}
            transparent
            opacity={0.65}
            toneMapped={false}
          />
        </mesh>
      ))}

    </group>
  );
}

/* ----------------------------------------
   Main Illustration
---------------------------------------- */

export default function EducationIllustration() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-hidden="true"
      className="
        relative h-[340px] w-full
        md:h-[440px] lg:h-[500px]
      "
    >

      {/* Ambient background glow */}

      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2 h-[65%] w-[65%]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#E6C88B]/[0.07]
          blur-[100px]
        "
      />

      {/* Three.js scene */}

      <div className="absolute inset-0">

        <Canvas
          camera={{
            position: [4.2, 3.2, 7],
            fov: 42,
            near: 0.1,
            far: 50,
          }}
          dpr={[1, 1.5]}
          frameloop={reducedMotion ? "demand" : "always"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >

          <ambientLight intensity={1.2} />

          <directionalLight
            position={[4, 6, 5]}
            intensity={3}
            color="#FFF1D0"
          />

          <directionalLight
            position={[-4, 1, -3]}
            intensity={1.5}
            color="#E6C88B"
          />

          <pointLight
            position={[0, -2, 3]}
            intensity={8}
            color="#C9A46B"
          />

          <Suspense fallback={null}>

            <GraduationCap
              reducedMotion={reducedMotion}
            />

            <OrbitalRings
              reducedMotion={reducedMotion}
            />

            <FloatingParticles
              reducedMotion={reducedMotion}
            />

          </Suspense>

        </Canvas>

      </div>

      {/* Decorative bottom label */}

      <div
        className="
          pointer-events-none absolute
          inset-x-0 bottom-2 text-center
        "
      >
        <p
          className="
            text-[10px] uppercase
            tracking-[0.35em] text-[#E6C88B]/50
          "
        >
          Knowledge · Innovation · Growth
        </p>
      </div>

    </div>
  );
}