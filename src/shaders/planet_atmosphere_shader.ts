export const planetAtmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewDirection;

  void main() {
    vNormal = normalize(normalMatrix * normal);

    vec4 viewPosition =
      modelViewMatrix * vec4(position, 1.0);

    vViewDirection = normalize(-viewPosition.xyz);

    gl_Position =
      projectionMatrix * viewPosition;
  }
`;

export const planetAtmosphereFragmentShader = `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uPower;

  varying vec3 vNormal;
  varying vec3 vViewDirection;

  void main() {
    vec3 normal = normalize(vNormal);

    vec3 viewDirection =
      normalize(vViewDirection);

    float facing = abs(
      dot(normal, viewDirection)
    );

    float fresnel = pow(
      1.0 - facing,
      uPower
    );

    float glow = fresnel * uIntensity;

    gl_FragColor = vec4(
      uColor,
      clamp(glow, 0.0, 1.0)
    );

    #include <colorspace_fragment>
  }
`;