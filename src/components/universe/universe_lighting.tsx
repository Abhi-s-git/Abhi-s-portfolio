"use client";

export default function UniverseLighting() {
  return (
    <>
      {/* Subtle ambient illumination */}
      <ambientLight intensity={0.24} />

      {/* Main solar illumination */}
      <pointLight
        position={[0, 0, 0]}
        color="#FFD4A0"
        intensity={220}
        distance={150}
        decay={2}
      />

      {/* Soft cinematic fill light */}
      <directionalLight
        position={[10, 10, 15]}
        intensity={0.45}
        color="#C5D5EE"
      />

      {/* Subtle reflected environmental light */}
      <directionalLight
        position={[-15, -5, -10]}
        intensity={0.08}
        color="#8299C5"
      />
    </>
  );
}