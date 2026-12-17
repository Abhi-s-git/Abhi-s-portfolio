"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

interface AnimationProps {
  reducedMotion: boolean;
}

/* ========================================
   Briefcase Model
======================================== */

function Briefcase({ reducedMotion }: AnimationProps) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current || reducedMotion) return;

    const time = clock.getElapsedTime();

    group.current.position.y =
      Math.sin(time * 0.85) * 0.13;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      Math.sin(time * 0.35) * 0.25 + pointer.x * 0.25,
      3,
      delta
    );

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      0.08 - pointer.y * 0.15,
      3,
      delta
    );

    group.current.rotation.z =
      Math.sin(time * 0.45) * 0.035;
  });

  return (
    <group ref={group} rotation={[0.08, -0.3, 0]}>

      {/* Main briefcase body */}

      <RoundedBox
        args={[3.2, 2.05, 0.8]}
        radius={0.12}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#17131F"
          metalness={0.75}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Front metallic panel */}

      <RoundedBox
        args={[3.04, 1.89, 0.08]}
        radius={0.1}
        smoothness={4}
        position={[0, 0, 0.43]}
      >
        <meshStandardMaterial
          color="#21192E"
          metalness={0.65}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Back metallic panel */}

      <RoundedBox
        args={[3.04, 1.89, 0.08]}
        radius={0.1}
        smoothness={4}
        position={[0, 0, -0.43]}
      >
        <meshStandardMaterial
          color="#21192E"
          metalness={0.65}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Horizontal illuminated edges */}

      {[-0.91, 0.91].map((y) => (
        <mesh key={y} position={[0, y, 0.48]}>
          <boxGeometry args={[2.86, 0.025, 0.025]} />

          <meshStandardMaterial
            color="#A77AFF"
            emissive="#A77AFF"
            emissiveIntensity={2}
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Vertical illuminated edges */}

      {[-1.48, 1.48].map((x) => (
        <mesh key={x} position={[x, 0, 0.48]}>
          <boxGeometry args={[0.025, 1.78, 0.025]} />

          <meshStandardMaterial
            color="#A77AFF"
            emissive="#A77AFF"
            emissiveIntensity={2}
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Front panel separation */}

      <mesh position={[0, 0.32, 0.485]}>
        <boxGeometry args={[2.94, 0.035, 0.025]} />

        <meshStandardMaterial
          color="#08070D"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Handle supports */}

      {[-0.52, 0.52].map((x) => (
        <RoundedBox
          key={x}
          args={[0.18, 0.42, 0.2]}
          radius={0.045}
          smoothness={4}
          position={[x, 1.19, 0]}
        >
          <meshStandardMaterial
            color="#6D548E"
            metalness={0.9}
            roughness={0.25}
          />
        </RoundedBox>
      ))}

      {/* Handle grip */}

      <RoundedBox
        args={[1.22, 0.2, 0.24]}
        radius={0.07}
        smoothness={4}
        position={[0, 1.43, 0]}
      >
        <meshStandardMaterial
          color="#30233F"
          metalness={0.8}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Locking mechanisms */}

      {[-0.85, 0.85].map((x) => (
        <group key={x} position={[x, 0.32, 0.53]}>

          <RoundedBox
            args={[0.32, 0.42, 0.13]}
            radius={0.045}
            smoothness={4}
          >
            <meshStandardMaterial
              color="#A38DBF"
              metalness={0.95}
              roughness={0.2}
            />
          </RoundedBox>

          <mesh position={[0, 0, 0.075]}>
            <boxGeometry args={[0.16, 0.035, 0.025]} />

            <meshStandardMaterial
              color="#A77AFF"
              emissive="#A77AFF"
              emissiveIntensity={2}
            />
          </mesh>

        </group>
      ))}

      {/* Central emblem */}

      <group position={[0, -0.3, 0.5]}>

        <mesh rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.25, 0.25, 0.045]} />

          <meshStandardMaterial
            color="#A77AFF"
            emissive="#A77AFF"
            emissiveIntensity={1.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh
          position={[0, 0, 0.03]}
          rotation={[0, 0, Math.PI / 4]}
        >
          <boxGeometry args={[0.13, 0.13, 0.025]} />

          <meshStandardMaterial color="#17131F" />
        </mesh>

      </group>

      {/* Protective corner details */}

      {[-1, 1].flatMap((x) =>
        [-1, 1].map((y) => (
          <RoundedBox
            key={`${x}-${y}`}
            args={[0.23, 0.23, 0.1]}
            radius={0.045}
            smoothness={3}
            position={[x * 1.43, y * 0.86, 0.49]}
          >
            <meshStandardMaterial
              color="#655078"
              metalness={0.9}
              roughness={0.3}
            />
          </RoundedBox>
        ))
      )}

      {/* Bottom support feet */}

      {[-1.05, 1.05].map((x) => (
        <RoundedBox
          key={x}
          args={[0.3, 0.13, 0.42]}
          radius={0.035}
          smoothness={3}
          position={[x, -1.07, 0]}
        >
          <meshStandardMaterial
            color="#100D16"
            metalness={0.5}
            roughness={0.5}
          />
        </RoundedBox>
      ))}

    </group>
  );
}

/* ========================================
   Orbital Rings
======================================== */

function OrbitalRings({ reducedMotion }: AnimationProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;

    group.current.rotation.y += delta * 0.08;
    group.current.rotation.z += delta * 0.025;
  });

  return (
    <group ref={group}>

      <mesh rotation={[Math.PI / 2.4, 0, 0.3]}>
        <torusGeometry args={[2.35, 0.009, 8, 128]} />

        <meshBasicMaterial
          color="#A77AFF"
          transparent
          opacity={0.32}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.8, 0.7, -0.4]}>
        <torusGeometry args={[2.65, 0.007, 8, 128]} />

        <meshBasicMaterial
          color="#7650B5"
          transparent
          opacity={0.24}
        />
      </mesh>

      <mesh rotation={[0.2, 0.6, 0.9]}>
        <torusGeometry args={[2.9, 0.006, 8, 128]} />

        <meshBasicMaterial
          color="#A77AFF"
          transparent
          opacity={0.15}
        />
      </mesh>

    </group>
  );
}

/* ========================================
   Floating Particles
======================================== */

function FloatingParticles({
  reducedMotion,
}: AnimationProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;

    group.current.rotation.y += delta * 0.035;
  });

  return (
    <group ref={group}>

      {Array.from({ length: 32 }, (_, index) => {
        const angle = index * 2.399963;

        const radius = 2.3 + (index % 5) * 0.22;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(index * 1.7) * 2.1;
        const z = Math.sin(angle) * radius;

        const size = 0.012 + (index % 3) * 0.007;

        return (
          <mesh
            key={index}
            position={[x, y, z]}
          >
            <sphereGeometry args={[size, 8, 8]} />

            <meshBasicMaterial
              color={
                index % 3 === 0
                  ? "#D6C0FF"
                  : "#A77AFF"
              }
              transparent
              opacity={0.3 + (index % 4) * 0.15}
            />
          </mesh>
        );
      })}

    </group>
  );
}

/* ========================================
   Scene Lighting
======================================== */

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={1.1} />

      <directionalLight
        position={[4, 5, 6]}
        intensity={3}
        color="#E5D8FF"
      />

      <directionalLight
        position={[-4, 2, -3]}
        intensity={2}
        color="#7650B5"
      />

      <pointLight
        position={[0, -3, 2]}
        intensity={10}
        color="#A77AFF"
        distance={10}
        decay={2}
      />

      <pointLight
        position={[3, 1, -2]}
        intensity={6}
        color="#6342AA"
        distance={8}
      />
    </>
  );
}

/* ========================================
   Main Illustration Component
======================================== */

export default function InternshipsIllustration() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-hidden="true"
      className="
        relative h-[340px] w-full
        select-none
        sm:h-[420px]
        lg:h-[520px]
      "
    >
      {/* Ambient background glow */}

      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[65%] w-[65%]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#7650B5]/15
          blur-[90px]
        "
      />

      {/* 3D Canvas */}

      <Canvas
        camera={{
          position: [3.8, 2.5, 7.5],
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        }}
        style={{
          background: "transparent",
          touchAction: "pan-y",
        }}
        className="!touch-pan-y"
        fallback={
          <div className="flex h-full items-center justify-center text-[#A77AFF]">
            Professional Experience
          </div>
        }
      >
        <SceneLighting />

        <Briefcase reducedMotion={reducedMotion} />

        <OrbitalRings reducedMotion={reducedMotion} />

        <FloatingParticles
          reducedMotion={reducedMotion}
        />
      </Canvas>

      {/* Bottom decorative label */}

      <div
        className="
          pointer-events-none absolute
          bottom-0 left-0 right-0
          flex items-center justify-center
          gap-3
        "
      >
        <span className="h-px w-6 bg-[#A77AFF]/30" />

        <p
          className="
            text-center text-[9px] uppercase
            tracking-[0.25em] text-[#A77AFF]/65
          "
        >
          Experience · Innovation · Growth
        </p>

        <span className="h-px w-6 bg-[#A77AFF]/30" />
      </div>

    </div>
  );
}