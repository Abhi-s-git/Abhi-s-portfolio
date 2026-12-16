"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

import type { Group } from "three";

import CommunicationSatellite from "./communication_satellite";

interface SatelliteSystemProps {
  planetRadius: number;
}

export default function SatelliteSystem({
  planetRadius,
}: SatelliteSystemProps) {
  const orbitOne = useRef<Group>(null);
  const orbitTwo = useRef<Group>(null);
  const orbitThree = useRef<Group>(null);

  useFrame((_, delta) => {
    if (orbitOne.current) {
      orbitOne.current.rotation.y +=
        delta * 0.25;
    }

    if (orbitTwo.current) {
      orbitTwo.current.rotation.y -=
        delta * 0.18;
    }

    if (orbitThree.current) {
      orbitThree.current.rotation.y +=
        delta * 0.12;
    }
  });

  return (
    <>
      {/* Satellite orbit 01 */}
      <group rotation={[0.3, 0, 0.2]}>
        <group ref={orbitOne}>
          <group
            position={[
              planetRadius * 1.65,
              0,
              0,
            ]}
          >
            <CommunicationSatellite
              scale={0.65}
              signalPhase={0}
            />
          </group>
        </group>
      </group>

      {/* Satellite orbit 02 */}
      <group rotation={[1.1, 0, 0.5]}>
        <group
          ref={orbitTwo}
          rotation={[0, Math.PI, 0]}
        >
          <group
            position={[
              planetRadius * 2.0,
              0,
              0,
            ]}
          >
            <CommunicationSatellite
              scale={0.55}
              signalPhase={2}
            />
          </group>
        </group>
      </group>

      {/* Satellite orbit 03 */}
      <group rotation={[0.6, 0, -0.8]}>
        <group
          ref={orbitThree}
          rotation={[0, Math.PI / 2, 0]}
        >
          <group
            position={[
              planetRadius * 2.4,
              0,
              0,
            ]}
          >
            <CommunicationSatellite
              scale={0.5}
              signalPhase={4}
            />
          </group>
        </group>
      </group>
    </>
  );
}