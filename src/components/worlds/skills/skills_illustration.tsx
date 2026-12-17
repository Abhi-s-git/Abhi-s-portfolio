"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Line } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

const PRIMARY_COLOR = "#38BDF8";
const SECONDARY_COLOR = "#2563EB";

/* ========================================
   NETWORK NODE POSITIONS
======================================== */

const NETWORK_NODES: [number, number, number][] = [
  [2.25, 0.85, 0.4],
  [1.2, -1.85, 0.7],
  [-1.3, -1.75, -0.3],
  [-2.25, 0.6, 0.4],
  [-0.85, 2.1, -0.5],
  [1.1, 1.8, -0.8],
];

/* ========================================
   CENTRAL INTELLIGENCE CORE
======================================== */

function IntelligenceCore({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const coreRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;

    const time = clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x =
        Math.sin(time * 0.35) * 0.12;
    }

    if (innerRef.current) {
      const scale = 1 + Math.sin(time * 1.5) * 0.07;

      innerRef.current.scale.setScalar(scale);
      innerRef.current.rotation.y -= delta * 0.35;
    }
  });

  return (
    <group ref={coreRef}>

      {/* Outer geometric shell */}

      <mesh>
        <icosahedronGeometry args={[1.05, 0]} />

        <meshStandardMaterial
          color="#081827"
          metalness={0.8}
          roughness={0.25}
          transparent
          opacity={0.55}
          depthWrite={false}
        />

        <Edges
          color={PRIMARY_COLOR}
          threshold={15}
        />
      </mesh>

      {/* Secondary wireframe */}

      <mesh rotation={[0.3, 0.4, 0.2]}>
        <icosahedronGeometry args={[0.78, 0]} />

        <meshBasicMaterial
          color={PRIMARY_COLOR}
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>

      {/* Illuminated inner core */}

      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.42, 0]} />

        <meshStandardMaterial
          color="#7DD3FC"
          emissive={PRIMARY_COLOR}
          emissiveIntensity={2}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>

      <pointLight
        color={PRIMARY_COLOR}
        intensity={5}
        distance={5}
        decay={2}
      />

    </group>
  );
}

/* ========================================
   FLOATING TECHNOLOGY NODE
======================================== */

function TechnologyNode({
  position,
  index,
  reducedMotion,
}: {
  position: [number, number, number];
  index: number;
  reducedMotion: boolean;
}) {
  const nodeRef = useRef<THREE.Group>(null);
  const materialRef =
    useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;

    const time = clock.getElapsedTime();

    if (nodeRef.current) {
      nodeRef.current.rotation.y += delta * 0.3;
      nodeRef.current.rotation.x += delta * 0.12;
    }

    if (materialRef.current) {
      materialRef.current.emissiveIntensity =
        0.7 + Math.sin(time * 1.5 + index) * 0.3;
    }
  });

  return (
    <group position={position}>

      <group ref={nodeRef}>

        {/* Outer node shell */}

        <mesh>
          <octahedronGeometry args={[0.23, 0]} />

          <meshStandardMaterial
            color="#102B40"
            metalness={0.7}
            roughness={0.25}
          />

          <Edges color={PRIMARY_COLOR} />
        </mesh>

        {/* Node center */}

        <mesh>
          <octahedronGeometry args={[0.11, 0]} />

          <meshStandardMaterial
            ref={materialRef}
            color="#BAE6FD"
            emissive={PRIMARY_COLOR}
            emissiveIntensity={0.8}
          />
        </mesh>

      </group>

    </group>
  );
}

/* ========================================
   ANIMATED DATA TRANSMISSION
======================================== */

function DataPulse({
  destination,
  index,
  reducedMotion,
}: {
  destination: [number, number, number];
  index: number;
  reducedMotion: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const target = useMemo(
    () => new THREE.Vector3(...destination),
    [destination]
  );

  useFrame(({ clock }) => {
    if (reducedMotion || !pulseRef.current) return;

    const time = clock.getElapsedTime();

    const progress =
      (time * 0.32 + index * 0.17) % 1;

    pulseRef.current.position
      .copy(target)
      .multiplyScalar(progress);

    const scale =
      0.5 + Math.sin(progress * Math.PI) * 0.5;

    pulseRef.current.scale.setScalar(scale);
  });

  if (reducedMotion) return null;

  return (
    <mesh ref={pulseRef}>
      <sphereGeometry args={[0.045, 12, 12]} />

      <meshBasicMaterial color="#BAE6FD" />
    </mesh>
  );
}

/* ========================================
   NETWORK CONNECTIONS
======================================== */

function TechnologyNetwork({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <group>

      {NETWORK_NODES.map((position, index) => (
        <group key={index}>

          {/* Connection to central core */}

          <Line
            points={[[0, 0, 0], position]}
            color={PRIMARY_COLOR}
            lineWidth={1}
            transparent
            opacity={0.25}
          />

          {/* Connection to neighboring node */}

          <Line
            points={[
              position,
              NETWORK_NODES[
                (index + 1) % NETWORK_NODES.length
              ],
            ]}
            color={SECONDARY_COLOR}
            lineWidth={0.7}
            transparent
            opacity={0.18}
          />

          <TechnologyNode
            position={position}
            index={index}
            reducedMotion={reducedMotion}
          />

          <DataPulse
            destination={position}
            index={index}
            reducedMotion={reducedMotion}
          />

        </group>
      ))}

    </group>
  );
}

/* ========================================
   HOLOGRAPHIC ORBITAL RINGS
======================================== */

function HolographicRings({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const firstRing = useRef<THREE.Mesh>(null);
  const secondRing = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    if (firstRing.current) {
      firstRing.current.rotation.y += delta * 0.1;
    }

    if (secondRing.current) {
      secondRing.current.rotation.x -= delta * 0.08;
    }
  });

  return (
    <group>

      <mesh
        ref={firstRing}
        rotation={[Math.PI / 3, 0.25, 0]}
      >
        <torusGeometry args={[2.75, 0.009, 8, 128]} />

        <meshBasicMaterial
          color={PRIMARY_COLOR}
          transparent
          opacity={0.28}
        />
      </mesh>

      <mesh
        ref={secondRing}
        rotation={[0.4, Math.PI / 3, 0.5]}
      >
        <torusGeometry args={[2.95, 0.007, 8, 128]} />

        <meshBasicMaterial
          color={SECONDARY_COLOR}
          transparent
          opacity={0.22}
        />
      </mesh>

    </group>
  );
}

/* ========================================
   AMBIENT ENERGY PARTICLES
======================================== */

function EnergyParticles({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const particlesRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 48;
    const coordinates = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = i * 2.399963;
      const height = 1 - (i / (count - 1)) * 2;
      const radius = 3 + (i % 5) * 0.12;

      const horizontal =
        Math.sqrt(1 - height * height);

      coordinates[i * 3] =
        Math.cos(angle) * horizontal * radius;

      coordinates[i * 3 + 1] =
        height * radius;

      coordinates[i * 3 + 2] =
        Math.sin(angle) * horizontal * radius;
    }

    return coordinates;
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !particlesRef.current) return;

    particlesRef.current.rotation.y += delta * 0.035;
  });

  return (
    <points ref={particlesRef}>

      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color={PRIMARY_COLOR}
        size={0.025}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />

    </points>
  );
}

/* ========================================
   COMPLETE TECHNOLOGY CORE
======================================== */

function TechnologyCore({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    if (reducedMotion || !groupRef.current) return;

    const time = clock.getElapsedTime();

    groupRef.current.position.y =
      Math.sin(time * 0.7) * 0.1;

    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      pointer.y * 0.15,
      3,
      delta
    );

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      pointer.x * 0.2 +
        Math.sin(time * 0.25) * 0.12,
      3,
      delta
    );
  });

  return (
    <group ref={groupRef}>

      <IntelligenceCore
        reducedMotion={reducedMotion}
      />

      <TechnologyNetwork
        reducedMotion={reducedMotion}
      />

      <HolographicRings
        reducedMotion={reducedMotion}
      />

      <EnergyParticles
        reducedMotion={reducedMotion}
      />

    </group>
  );
}

/* ========================================
   MAIN SKILLS ILLUSTRATION
======================================== */

export default function SkillsIllustration() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-hidden="true"
      className="
        relative h-[340px] w-full
        md:h-[460px] lg:h-[550px]
      "
    >

      {/* Ambient background illumination */}

      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[60%] w-[60%]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#2563EB]/10
          blur-[100px]
        "
      />

      {/* 3D technology network */}

      <Canvas
        camera={{
          position: [0.8, 0.5, 10.5],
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
          <div
            className="
              flex h-full items-center
              justify-center text-sm
              tracking-widest text-[#38BDF8]/60
            "
          >
            Technology Network
          </div>
        }
      >

        <ambientLight intensity={1.2} />

        <directionalLight
          position={[4, 5, 6]}
          intensity={2.5}
          color="#E0F2FE"
        />

        <directionalLight
          position={[-4, -2, -3]}
          intensity={1.5}
          color={SECONDARY_COLOR}
        />

        <TechnologyCore
          reducedMotion={reducedMotion}
        />

      </Canvas>

    </div>
  );
}