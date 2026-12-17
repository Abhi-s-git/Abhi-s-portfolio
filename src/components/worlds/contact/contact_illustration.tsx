"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

const PRIMARY = "#C0D4E8";
const SECONDARY = "#94A3B8";
const SOLAR_BLUE = "#183C70";

/* ========================================
   SATELLITE MAIN BODY
======================================== */

function SatelliteBody() {
  return (
    <group>

      {/* Main metallic housing */}

      <mesh>
        <boxGeometry args={[0.95, 1.2, 0.85]} />

        <meshStandardMaterial
          color="#B8C2CC"
          metalness={0.75}
          roughness={0.35}
        />

        <Edges color="#E2E8F0" />
      </mesh>

      {/* Front equipment panel */}

      <mesh position={[0, 0, 0.44]}>
        <boxGeometry args={[0.72, 0.92, 0.04]} />

        <meshStandardMaterial
          color="#202B38"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Equipment compartments */}

      {[-0.22, 0, 0.22].map((y, index) => (
        <mesh key={index} position={[0, y, 0.47]}>
          <boxGeometry args={[0.48, 0.12, 0.035]} />

          <meshStandardMaterial
            color="#64748B"
            metalness={0.7}
            roughness={0.35}
          />
        </mesh>
      ))}

      {/* Upper mounting plate */}

      <mesh position={[0, 0.63, 0]}>
        <boxGeometry args={[1.02, 0.08, 0.92]} />

        <meshStandardMaterial
          color="#D1D5DB"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Lower mounting plate */}

      <mesh position={[0, -0.63, 0]}>
        <boxGeometry args={[1.02, 0.08, 0.92]} />

        <meshStandardMaterial
          color="#94A3B8"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Communication status light */}

      <mesh position={[0.26, -0.35, 0.49]}>
        <sphereGeometry args={[0.035, 12, 12]} />

        <meshBasicMaterial color="#7DD3FC" />
      </mesh>

    </group>
  );
}

/* ========================================
   PHOTOVOLTAIC SOLAR PANEL
======================================== */

function SolarPanel({
  side,
}: {
  side: -1 | 1;
}) {
  return (
    <group position={[side * 1.85, 0, 0]}>

      {/* Connecting support arm */}

      <mesh position={[-side * 1.12, 0, 0]}>
        <boxGeometry args={[0.65, 0.12, 0.12]} />

        <meshStandardMaterial
          color="#94A3B8"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Metallic panel frame */}

      <mesh>
        <boxGeometry args={[2.05, 0.95, 0.09]} />

        <meshStandardMaterial
          color="#94A3B8"
          metalness={0.75}
          roughness={0.35}
        />
      </mesh>

      {/* Dark photovoltaic backing */}

      <mesh position={[0, 0, 0.055]}>
        <boxGeometry args={[1.96, 0.86, 0.025]} />

        <meshStandardMaterial
          color="#081426"
          metalness={0.4}
          roughness={0.35}
        />
      </mesh>

      {/* Individual photovoltaic cells */}

      {Array.from({ length: 6 }, (_, column) =>
        Array.from({ length: 3 }, (_, row) => (
          <mesh
            key={`${column}-${row}`}
            position={[
              (column - 2.5) * 0.32,
              (row - 1) * 0.28,
              0.075,
            ]}
          >
            <boxGeometry args={[0.3, 0.26, 0.018]} />

            <meshStandardMaterial
              color={
                (column + row) % 2 === 0
                  ? SOLAR_BLUE
                  : "#214B80"
              }
              metalness={0.65}
              roughness={0.28}
              emissive="#102A50"
              emissiveIntensity={0.12}
            />

            <Edges color="#426A94" />
          </mesh>
        ))
      )}

    </group>
  );
}

/* ========================================
   PARABOLIC COMMUNICATION DISH
======================================== */

function CommunicationDish() {
  const dishPoints = useMemo(() => {
    const points: THREE.Vector2[] = [];

    for (let i = 0; i <= 32; i++) {
      const radius = (i / 32) * 0.72;
      const height = radius * radius * 0.75;

      points.push(
        new THREE.Vector2(radius, height)
      );
    }

    return points;
  }, []);

  return (
    <group position={[0, 0.65, 0]}>

      {/* Dish support */}

      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry
          args={[0.1, 0.16, 0.3, 24]}
        />

        <meshStandardMaterial
          color="#94A3B8"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Parabolic reflector */}

      <group
        position={[0, 0.3, 0]}
        rotation={[0.2, 0, -0.12]}
      >

        <mesh>
          <latheGeometry args={[dishPoints, 64]} />

          <meshStandardMaterial
            color="#D6DEE8"
            metalness={0.8}
            roughness={0.28}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Outer dish rim */}

        <mesh
          position={[0, 0.3888, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry
            args={[0.72, 0.025, 12, 64]}
          />

          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>

        {/* Central feed antenna */}

        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry
            args={[0.035, 0.055, 0.6, 16]}
          />

          <meshStandardMaterial
            color="#94A3B8"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>

        {/* Antenna transmitter */}

        <mesh position={[0, 0.63, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />

          <meshStandardMaterial
            color="#E0F2FE"
            emissive="#7DD3FC"
            emissiveIntensity={1.8}
          />
        </mesh>

      </group>

    </group>
  );
}

/* ========================================
   TRANSMISSION SIGNAL WAVES
======================================== */

function TransmissionWave({
  index,
  reducedMotion,
}: {
  index: number;
  reducedMotion: boolean;
}) {
  const waveRef = useRef<THREE.Mesh>(null);

  const materialRef =
    useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    if (
      reducedMotion ||
      !waveRef.current ||
      !materialRef.current
    ) {
      return;
    }

    const time = clock.getElapsedTime();

    const progress =
      (time * 0.35 + index / 3) % 1;

    const scale = 0.2 + progress * 1.35;

    waveRef.current.scale.setScalar(scale);

    waveRef.current.position.y =
      1.65 + progress * 1.1;

    materialRef.current.opacity =
      Math.sin(progress * Math.PI) * 0.4;
  });

  return (
    <mesh
      ref={waveRef}
      position={[0, 1.8 + index * 0.35, 0]}
      rotation={[Math.PI / 2, 0, 0]}
      scale={0.4 + index * 0.35}
    >
      <torusGeometry args={[0.8, 0.012, 8, 64]} />

      <meshBasicMaterial
        ref={materialRef}
        color={PRIMARY}
        transparent
        opacity={0.2}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ========================================
   AMBIENT ORBITAL RINGS
======================================== */

function OrbitalRings({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const ringRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (reducedMotion || !ringRef.current) return;

    ringRef.current.rotation.y += delta * 0.05;
  });

  return (
    <group ref={ringRef}>

      <mesh rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[3.35, 0.008, 8, 128]} />

        <meshBasicMaterial
          color={PRIMARY}
          transparent
          opacity={0.14}
        />
      </mesh>

      <mesh rotation={[0.2, Math.PI / 3, 0.4]}>
        <torusGeometry args={[3.6, 0.006, 8, 128]} />

        <meshBasicMaterial
          color={SECONDARY}
          transparent
          opacity={0.1}
        />
      </mesh>

    </group>
  );
}

/* ========================================
   AMBIENT SPACE PARTICLES
======================================== */

function SpaceParticles() {
  const positions = useMemo(() => {
    const count = 48;
    const coordinates = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = i * 2.399963;
      const height = 1 - (i / (count - 1)) * 2;
      const radius = 3.7 + (i % 5) * 0.15;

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

  return (
    <points>

      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color={PRIMARY}
        size={0.025}
        transparent
        opacity={0.4}
        depthWrite={false}
        sizeAttenuation
      />

    </points>
  );
}

/* ========================================
   COMPLETE SATELLITE MODEL
======================================== */

function CommunicationSatellite({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const satelliteRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    if (
      reducedMotion ||
      !satelliteRef.current
    ) {
      return;
    }

    const time = clock.getElapsedTime();

    satelliteRef.current.position.y =
      Math.sin(time * 0.7) * 0.12;

    satelliteRef.current.rotation.x =
      THREE.MathUtils.damp(
        satelliteRef.current.rotation.x,
        0.15 + pointer.y * 0.12,
        3,
        delta
      );

    satelliteRef.current.rotation.y =
      THREE.MathUtils.damp(
        satelliteRef.current.rotation.y,
        -0.3 +
          pointer.x * 0.22 +
          Math.sin(time * 0.3) * 0.12,
        3,
        delta
      );

    satelliteRef.current.rotation.z =
      -0.25 + Math.sin(time * 0.45) * 0.035;
  });

  return (
    <group>

      <group
        ref={satelliteRef}
        rotation={[0.15, -0.3, -0.25]}
      >

        <SatelliteBody />

        <SolarPanel side={-1} />
        <SolarPanel side={1} />

        <CommunicationDish />

        {Array.from({ length: 3 }, (_, index) => (
          <TransmissionWave
            key={index}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}

      </group>

      <OrbitalRings
        reducedMotion={reducedMotion}
      />

      <SpaceParticles />

    </group>
  );
}

/* ========================================
   MAIN CONTACT ILLUSTRATION
======================================== */

export default function ContactIllustration() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-hidden="true"
      className="
        relative h-[340px] w-full
        md:h-[460px] lg:h-[550px]
      "
    >

      {/* Silver ambient glow */}

      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[60%] w-[60%]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#94A3B8]/10
          blur-[100px]
        "
      />

      <Canvas
        camera={{
          position: [0, 0.5, 13],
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
              tracking-widest text-[#C0D4E8]/60
            "
          >
            Communication Satellite
          </div>
        }
      >

        <ambientLight intensity={1.5} />

        <directionalLight
          position={[4, 5, 6]}
          intensity={3}
          color="#F1F5F9"
        />

        <directionalLight
          position={[-4, 2, -3]}
          intensity={2}
          color="#93C5FD"
        />

        <pointLight
          position={[0, 3, 3]}
          intensity={8}
          distance={10}
          color={PRIMARY}
        />

        <CommunicationSatellite
          reducedMotion={reducedMotion}
        />

      </Canvas>

    </div>
  );
}