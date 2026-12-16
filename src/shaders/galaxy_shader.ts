export const galaxyVertexShader = `
  uniform float uSize;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute vec3 aColor;

  varying vec3 vColor;

  void main() {
    vColor = aColor;

    vec4 mvPosition =
      modelViewMatrix * vec4(position, 1.0);

    gl_Position =
      projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      uSize *
      aScale *
      uPixelRatio *
      (180.0 / max(1.0, -mvPosition.z)),
      0.5,
      8.0
    );
  }
`;

export const galaxyFragmentShader = `
  uniform float uIntensity;

  varying vec3 vColor;

  void main() {
    float distanceToCenter =
      length(gl_PointCoord - vec2(0.5));

    if (distanceToCenter > 0.5) {
      discard;
    }

    float strength = exp(
      -distanceToCenter *
      distanceToCenter *
      22.0
    );

    float edgeFade = 1.0 - smoothstep(
      0.35,
      0.5,
      distanceToCenter
    );

    strength *= edgeFade;

    vec3 color =
      vColor * uIntensity;

    gl_FragColor = vec4(
      color,
      strength
    );

    #include <colorspace_fragment>
  }
`;