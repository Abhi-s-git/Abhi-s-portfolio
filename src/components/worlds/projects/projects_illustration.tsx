"use client";

import { useRef } from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import { RoundedBox } from "@react-three/drei";

import { useReducedMotion } from "motion/react";

import * as THREE from "three";

const ORANGE = "#FF541F";
const LIGHT_ORANGE = "#FF9A55";
const DARK_METAL = "#18181F";

interface AnimationProps {
  reducedMotion: boolean;
}

/* ========================================
   CIRCUIT TRACE
======================================== */

interface CircuitTraceProps {
  points: [number, number, number][];
}

function CircuitTrace({ points }: CircuitTraceProps) {
  return (
    <group>
      {points.slice(0, -1).map((point, index) => {
        const start = new THREE.Vector3(...point);

        const end = new THREE.Vector3(
          ...points[index + 1]
        );

        const direction = end.clone().sub(start);

        const midpoint = start
          .clone()
          .add(end)
          .multiplyScalar(0.5);

        const rotation = new THREE.Quaternion()
          .setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            direction.clone().normalize()
          );

        return (
          <mesh
            key={index}
            position={midpoint}
            quaternion={rotation}
          >
            <cylinderGeometry
              args={[
                0.012,
                0.012,
                direction.length(),
                6,
              ]}
            />

            <meshStandardMaterial
              color={ORANGE}
              emissive={ORANGE}
              emissiveIntensity={1.8}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/* ========================================
   PROCESSOR PINS
======================================== */

function ProcessorPins() {
  return (
    <group>
      {Array.from({ length: 12 }, (_, index) => {
        const offset = -0.88 + index * 0.16;

        return (
          <group key={index}>
            {/* Left pins */}

            <mesh position={[-1.17, 0.19, offset]}>
              <boxGeometry args={[0.32, 0.07, 0.065]} />

              <meshStandardMaterial
                color="#C9A46B"
                metalness={0.9}
                roughness={0.25}
              />
            </mesh>

            {/* Right pins */}

            <mesh position={[1.17, 0.19, offset]}>
              <boxGeometry args={[0.32, 0.07, 0.065]} />

              <meshStandardMaterial
                color="#C9A46B"
                metalness={0.9}
                roughness={0.25}
              />
            </mesh>

            {/* Front pins */}

            <mesh position={[offset, 0.19, 1.17]}>
              <boxGeometry args={[0.065, 0.07, 0.32]} />

              <meshStandardMaterial
                color="#C9A46B"
                metalness={0.9}
                roughness={0.25}
              />
            </mesh>

            {/* Back pins */}

            <mesh position={[offset, 0.19, -1.17]}>
              <boxGeometry args={[0.065, 0.07, 0.32]} />

              <meshStandardMaterial
                color="#C9A46B"
                metalness={0.9}
                roughness={0.25}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ========================================
   CIRCUIT BOARD
======================================== */

function CircuitBoard() {
  return (
    <group>
      {/* Main board */}

      <RoundedBox
        args={[3.6, 0.18, 3.6]}
        radius={0.07}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#101014"
          metalness={0.65}
          roughness={0.4}
        />
      </RoundedBox>

      {/* Upper metallic layer */}

      <RoundedBox
        args={[3.4, 0.045, 3.4]}
        radius={0.02}
        smoothness={3}
        position={[0, 0.11, 0]}
      >
        <meshStandardMaterial
          color="#24242C"
          metalness={0.8}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Illuminated perimeter */}

      <CircuitTrace
        points={[
          [-1.65, 0.14, -1.65],
          [1.65, 0.14, -1.65],
          [1.65, 0.14, 1.65],
          [-1.65, 0.14, 1.65],
          [-1.65, 0.14, -1.65],
        ]}
      />

      {/* Processor circuit connections */}

      {Array.from({ length: 6 }, (_, index) => {
        const offset = -0.75 + index * 0.3;

        return (
          <group key={index}>
            <CircuitTrace
              points={[
                [1.2, 0.14, offset],
                [1.42, 0.14, offset],
                [1.55, 0.14, offset + 0.1],
              ]}
            />

            <CircuitTrace
              points={[
                [-1.2, 0.14, offset],
                [-1.42, 0.14, offset],
                [-1.55, 0.14, offset + 0.1],
              ]}
            />

            <CircuitTrace
              points={[
                [offset, 0.14, 1.2],
                [offset, 0.14, 1.42],
                [offset + 0.1, 0.14, 1.55],
              ]}
            />

            <CircuitTrace
              points={[
                [offset, 0.14, -1.2],
                [offset, 0.14, -1.42],
                [offset + 0.1, 0.14, -1.55],
              ]}
            />
          </group>
        );
      })}

      {/* Corner mounting points */}

      {[
        [-1.48, -1.48],
        [1.48, -1.48],
        [-1.48, 1.48],
        [1.48, 1.48],
      ].map(([x, z], index) => (
        <mesh
          key={index}
          position={[x, 0.16, z]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.09, 0.025, 8, 24]} />

          <meshStandardMaterial
            color="#A1A1AA"
            metalness={0.9}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ========================================
   CENTRAL PROCESSOR
======================================== */

function Processor({ reducedMotion }: AnimationProps) {
  const coreMaterial =
    useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (!coreMaterial.current || reducedMotion) return;

    coreMaterial.current.emissiveIntensity =
      2.5 + Math.sin(clock.elapsedTime * 2) * 0.8;
  });

  return (
    <group>
      <ProcessorPins />

      {/* Processor body */}

      <RoundedBox
        args={[2.15, 0.36, 2.15]}
        radius={0.09}
        smoothness={4}
        position={[0, 0.32, 0]}
      >
        <meshStandardMaterial
          color={DARK_METAL}
          metalness={0.85}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Orange processor border */}

      <RoundedBox
        args={[1.94, 0.07, 1.94]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.53, 0]}
      >
        <meshStandardMaterial
          color={ORANGE}
          emissive={ORANGE}
          emissiveIntensity={1.4}
          metalness={0.5}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Processor heat spreader */}

      <RoundedBox
        args={[1.79, 0.12, 1.79]}
        radius={0.05}
        smoothness={4}
        position={[0, 0.59, 0]}
      >
        <meshStandardMaterial
          color="#303038"
          metalness={0.95}
          roughness={0.25}
        />
      </RoundedBox>

      {/* Inner processor socket */}

      <RoundedBox
        args={[1.05, 0.08, 1.05]}
        radius={0.03}
        smoothness={3}
        position={[0, 0.68, 0]}
      >
        <meshStandardMaterial
          color="#09090C"
          metalness={0.7}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Central energy core */}

      <RoundedBox
        args={[0.65, 0.1, 0.65]}
        radius={0.04}
        smoothness={4}
        position={[0, 0.75, 0]}
      >
        <meshStandardMaterial
          ref={coreMaterial}
          color={LIGHT_ORANGE}
          emissive={ORANGE}
          emissiveIntensity={2.5}
          metalness={0.25}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Core circuit grid */}

      {Array.from({ length: 4 }, (_, index) => {
        const offset = -0.24 + index * 0.16;

        return (
          <group key={index}>
            <mesh position={[offset, 0.805, 0]}>
              <boxGeometry args={[0.012, 0.012, 0.58]} />

              <meshBasicMaterial color="#6B210D" />
            </mesh>

            <mesh position={[0, 0.805, offset]}>
              <boxGeometry args={[0.58, 0.012, 0.012]} />

              <meshBasicMaterial color="#6B210D" />
            </mesh>
          </group>
        );
      })}

      {/* Energy light */}

      <pointLight
        position={[0, 1.1, 0]}
        color={ORANGE}
        intensity={3}
        distance={3}
        decay={2}
      />
    </group>
  );
}

/* ========================================
   ROTATING ENERGY RINGS
======================================== */

function EnergyRings({ reducedMotion }: AnimationProps) {
  const ringOne = useRef<THREE.Mesh>(null);
  const ringTwo = useRef<THREE.Mesh>(null);
  const ringThree = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    if (ringOne.current) {
      ringOne.current.rotation.z += delta * 0.18;
    }

    if (ringTwo.current) {
      ringTwo.current.rotation.y -= delta * 0.15;
    }

    if (ringThree.current) {
      ringThree.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <group>
      <mesh
        ref={ringOne}
        rotation={[Math.PI / 2.3, 0, 0.2]}
      >
        <torusGeometry args={[2.65, 0.012, 8, 96, 5.5]} />

        <meshBasicMaterial
          color={ORANGE}
          transparent
          opacity={0.65}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={ringTwo}
        rotation={[0.6, 0.8, 0.3]}
      >
        <torusGeometry args={[2.9, 0.008, 8, 96]} />

        <meshBasicMaterial
          color={LIGHT_ORANGE}
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={ringThree}
        rotation={[1.1, 0.3, 0.8]}
      >
        <torusGeometry args={[3.15, 0.006, 8, 96]} />

        <meshBasicMaterial
          color={ORANGE}
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* ========================================
   ENERGY PARTICLES
======================================== */

function EnergyParticles({
  reducedMotion,
}: AnimationProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;

    group.current.rotation.y += delta * 0.06;
    group.current.rotation.z += delta * 0.025;
  });

  return (
    <group ref={group}>
      {Array.from({ length: 36 }, (_, index) => {
        const angle = index * 2.399963;

        const radius =
          2.4 + ((index * 17) % 10) * 0.09;

        const y =
          Math.sin(index * 1.7) * 1.65;

        const size =
          0.012 + (index % 4) * 0.006;

        return (
          <mesh
            key={index}
            position={[
              Math.cos(angle) * radius,
              y,
              Math.sin(angle) * radius,
            ]}
          >
            <sphereGeometry args={[size, 6, 6]} />

            <meshBasicMaterial
              color={
                index % 3 === 0
                  ? LIGHT_ORANGE
                  : ORANGE
              }
              transparent
              opacity={0.45 + (index % 4) * 0.15}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/* ========================================
   MAIN ENGINEERING CORE
======================================== */

function EngineeringCore({
  reducedMotion,
}: AnimationProps) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current || reducedMotion) return;

    const time = clock.elapsedTime;

    group.current.position.y =
      Math.sin(time * 0.85) * 0.15;

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      0.15 - pointer.y * 0.18,
      3,
      delta
    );

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      Math.sin(time * 0.45) * 0.3 +
        pointer.x * 0.3,
      3,
      delta
    );

    group.current.rotation.z =
      Math.sin(time * 0.6) * 0.04;
  });

  return (
    <>
      <group
        ref={group}
        rotation={[0.15, 0, 0]}
      >
        <CircuitBoard />

        <Processor reducedMotion={reducedMotion} />
      </group>

      <EnergyRings reducedMotion={reducedMotion} />

      <EnergyParticles reducedMotion={reducedMotion} />
    </>
  );
}

/* ========================================
   MAIN ILLUSTRATION
======================================== */

export default function ProjectsIllustration() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className="
        relative h-[340px] w-full
        md:h-[460px] lg:h-[550px]
      "
    >
      {/* Background illumination */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[65%] w-[65%]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#FF541F]/[0.08]
          blur-[100px]
        "
      />

      {/* 3D scene */}

      <div
        aria-hidden="true"
        className="absolute inset-0"
      >
        <Canvas
          camera={{
            position: [4.5, 4.2, 6.5],
            fov: 45,
            near: 0.1,
            far: 100,
          }}
          dpr={[1, 1.5]}
          frameloop={
            reducedMotion ? "demand" : "always"
          }
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "low-power",
          }}
          className="!touch-pan-y"
          style={{
            touchAction: "pan-y",
          }}
          fallback={
            <div className="flex h-full items-center justify-center text-sm tracking-widest text-[#FF8A50]">
              ENGINEERING & INNOVATION
            </div>
          }
        >
          {/* Scene lighting */}

          <ambientLight intensity={1.2} />

          <directionalLight
            position={[5, 8, 5]}
            intensity={3}
            color="#FFFFFF"
          />

          <directionalLight
            position={[-5, 3, -5]}
            intensity={1.5}
            color="#8A8AAB"
          />

          <pointLight
            position={[0, 3, 4]}
            intensity={12}
            distance={10}
            color={ORANGE}
          />

          <pointLight
            position={[-4, -2, -3]}
            intensity={6}
            distance={10}
            color={LIGHT_ORANGE}
          />

          <EngineeringCore
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>

      {/* Bottom caption */}

      <div
        className="
          pointer-events-none absolute
          bottom-2 left-0 right-0
          flex items-center justify-center gap-4
        "
      >
        <span className="h-px w-8 bg-[#FF541F]/30" />

        <p
          className="
            text-center text-[9px]
            uppercase tracking-[0.25em]
            text-[#FF8A50]/70
          "
        >
          Intelligence · Engineering · Innovation
        </p>

        <span className="h-px w-8 bg-[#FF541F]/30" />
      </div>
    </div>
  );
}