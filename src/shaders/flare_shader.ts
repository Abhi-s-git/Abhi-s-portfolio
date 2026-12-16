export const flareVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

export const flareFragmentShader = `
  uniform float uTime;
  uniform float uOffset;
  uniform float uIntensity;

  varying vec2 vUv;

  void main() {

    // Animated plasma energy
    float flow = sin(
      vUv.x * 24.0 -
      uTime * 3.0 +
      uOffset
    );

    float secondaryFlow = sin(
      vUv.x * 48.0 +
      uTime * 1.5
    );

    float energy =
      0.65 +
      flow * 0.25 +
      secondaryFlow * 0.1;

    // Smooth fade at the flare endpoints
    float edgeFade =
      smoothstep(0.0, 0.15, vUv.x) *
      (1.0 - smoothstep(0.85, 1.0, vUv.x));

    vec3 orange = vec3(
      1.0, 0.12, 0.005
    );

    vec3 yellow = vec3(
      1.0, 0.65, 0.12
    );

    vec3 color = mix(
      orange,
      yellow,
      energy
    );

    color *= 2.0;

    float alpha =
      energy *
      edgeFade *
      uIntensity;

    gl_FragColor = vec4(
      color,
      clamp(alpha, 0.0, 1.0)
    );

    #include <colorspace_fragment>
  }
`;