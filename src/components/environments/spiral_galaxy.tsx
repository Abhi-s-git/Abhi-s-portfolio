"use client";

import {
  useMemo,
  useRef,
  useEffect,
} from "react";

import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import {
  AdditiveBlending,
  BufferGeometry,
  BufferAttribute,
  Color,
  type Group,
} from "three";

import {
  galaxyVertexShader,
  galaxyFragmentShader,
} from "../../shaders/galaxy_shader";

interface SpiralGalaxyProps {
  position: [number, number, number];
  rotation?: [number, number, number];

  radius?: number;
  count?: number;
  branches?: number;
  spin?: number;

  randomness?: number;
  rotationSpeed?: number;

  innerColor?: string;
  outerColor?: string;

  intensity?: number;
  particleSize?: number;
  seed?: number;
}

// Deterministic random number generator
function createRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state =
      (Math.imul(1664525, state) +
        1013904223) >>> 0;

    return state / 4294967296;
  };
}

export default function SpiralGalaxy({
  position,
  rotation = [0, 0, 0],

  radius = 30,
  count = 18000,
  branches = 4,
  spin = 1.4,

  randomness = 0.35,
  rotationSpeed = 0.008,

  innerColor = "#FFD8A0",
  outerColor = "#739BFF",

  intensity = 0.65,
  particleSize = 1.4,
  seed = 42,
}: SpiralGalaxyProps) {
  const groupRef = useRef<Group>(null);

  const gl = useThree((state) => state.gl);

  const geometry = useMemo(() => {
    const random = createRandom(seed);

    const positions =
      new Float32Array(count * 3);

    const colors =
      new Float32Array(count * 3);

    const scales =
      new Float32Array(count);

    const centerColor =
      new Color(innerColor);

    const edgeColor =
      new Color(outerColor);

    const starColor = new Color();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Higher concentration of stars
      // toward the galactic center
      const normalizedRadius =
        Math.pow(random(), 1.7);

      const distance =
        normalizedRadius * radius;

      const branchAngle =
        ((i % branches) / branches) *
        Math.PI *
        2;

      // Spiral arm curvature
      const spinAngle =
        normalizedRadius *
        Math.PI *
        2 *
        spin;

      const angle =
        branchAngle + spinAngle;

      // Random dispersion around spiral arms
      const spread =
        randomness *
        radius *
        (0.15 + normalizedRadius * 0.85);

      const randomOffset = () =>
        Math.pow(random(), 2.5) *
        (random() < 0.5 ? -1 : 1) *
        spread;

      const randomX = randomOffset();

      const randomY =
        randomOffset() * 0.18;

      const randomZ = randomOffset();

      // Three-dimensional star positions
      positions[i3] =
        Math.cos(angle) *
          distance +
        randomX;

      positions[i3 + 1] =
        randomY;

      positions[i3 + 2] =
        Math.sin(angle) *
          distance +
        randomZ;

      // Warm center and cooler outer stars
      starColor
        .copy(centerColor)
        .lerp(
          edgeColor,
          normalizedRadius
        );

      // Occasional brighter white stars
      if (random() > 0.97) {
        starColor.lerp(
          new Color("#FFFFFF"),
          0.75
        );
      }

      const brightness =
        0.35 + random() * 0.65;

      colors[i3] =
        starColor.r * brightness;

      colors[i3 + 1] =
        starColor.g * brightness;

      colors[i3 + 2] =
        starColor.b * brightness;

      scales[i] =
        0.4 +
        Math.pow(random(), 3) * 2.2;
    }

    const galaxyGeometry =
      new BufferGeometry();

    galaxyGeometry.setAttribute(
      "position",
      new BufferAttribute(positions, 3)
    );

    galaxyGeometry.setAttribute(
      "aColor",
      new BufferAttribute(colors, 3)
    );

    galaxyGeometry.setAttribute(
      "aScale",
      new BufferAttribute(scales, 1)
    );

    galaxyGeometry.computeBoundingSphere();

    return galaxyGeometry;
  }, [
    radius,
    count,
    branches,
    spin,
    randomness,
    innerColor,
    outerColor,
    seed,
  ]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const uniforms = useMemo(
    () => ({
      uSize: {
        value: particleSize,
      },

      uPixelRatio: {
        value: gl.getPixelRatio(),
      },

      uIntensity: {
        value: intensity,
      },
    }),
    [particleSize, intensity, gl]
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y +=
        delta * rotationSpeed;
    }

    uniforms.uPixelRatio.value =
      gl.getPixelRatio();
  });

  return (
    <group
      position={position}
      rotation={rotation}
      name="distant-spiral-galaxy"
    >
      <group ref={groupRef}>
        <points
          geometry={geometry}
          raycast={() => null}
        >
          <shaderMaterial
            uniforms={uniforms}
            vertexShader={galaxyVertexShader}
            fragmentShader={galaxyFragmentShader}
            transparent
            depthWrite={false}
            depthTest
            blending={AdditiveBlending}
            toneMapped={false}
          />
        </points>
      </group>
    </group>
  );
}