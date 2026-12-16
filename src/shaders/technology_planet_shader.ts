export const technologyPlanetVertexShader = `
  varying vec3 vPosition;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;

  void main() {
    vPosition = position;

    vec4 worldPosition =
      modelMatrix * vec4(position, 1.0);

    vWorldPosition = worldPosition.xyz;

    vWorldNormal = normalize(
      mat3(modelMatrix) * normal
    );

    gl_Position =
      projectionMatrix *
      viewMatrix *
      worldPosition;
  }
`;

export const technologyPlanetFragmentShader = `
  uniform float uTime;
  uniform vec3 uSunPosition;

  varying vec3 vPosition;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;

  float hash(vec3 p) {
    return fract(
      sin(dot(p, vec3(127.1, 311.7, 74.7)))
      * 43758.5453
    );
  }

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        mix(
          hash(i),
          hash(i + vec3(1, 0, 0)),
          f.x
        ),
        mix(
          hash(i + vec3(0, 1, 0)),
          hash(i + vec3(1, 1, 0)),
          f.x
        ),
        f.y
      ),
      mix(
        mix(
          hash(i + vec3(0, 0, 1)),
          hash(i + vec3(1, 0, 1)),
          f.x
        ),
        mix(
          hash(i + vec3(0, 1, 1)),
          hash(i + vec3(1, 1, 1)),
          f.x
        ),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec3 p = normalize(vPosition);

    // Irregular planetary terrain
    float terrain = fbm(p * 8.0);

    float detail = fbm(p * 45.0);

    // Dark metallic surface colors
    vec3 darkMetal = vec3(
      0.018, 0.012, 0.035
    );

    vec3 purpleMetal = vec3(
      0.13, 0.065, 0.23
    );

    vec3 surface = mix(
      darkMetal,
      purpleMetal,
      terrain
    );

    surface *= 0.65 + detail * 0.7;

    // Procedural technological grid
    vec3 grid = abs(
      fract(p * 22.0) - 0.5
    );

    float gridDistance = min(
      min(grid.x, grid.y),
      grid.z
    );

    float circuit = 1.0 - smoothstep(
      0.008,
      0.035,
      gridDistance
    );

    // Restrict circuits to selected regions
    float technologyMask = smoothstep(
      0.42,
      0.65,
      fbm(p * 12.0)
    );

    circuit *= technologyMask;

    // Animated energy flow
    float pulse = 0.65 + 0.35 * sin(
      uTime * 1.5 +
      p.y * 25.0 +
      p.x * 15.0
    );

    vec3 energyColor = vec3(
      0.48,
      0.12,
      1.0
    );

    vec3 emission =
      energyColor * circuit * pulse * 0.8;

    // Solar illumination
    vec3 normal = normalize(vWorldNormal);

    vec3 lightDirection = normalize(
      uSunPosition - vWorldPosition
    );

    float diffuse = max(
      dot(normal, lightDirection),
      0.0
    );

    float illumination =
      0.22 + diffuse * 1.15;

    vec3 finalColor =
      surface * illumination + emission;

    gl_FragColor = vec4(
      finalColor,
      1.0
    );

    #include <colorspace_fragment>
  }
`;