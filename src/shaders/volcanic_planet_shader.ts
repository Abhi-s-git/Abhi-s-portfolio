export const volcanicPlanetVertexShader = `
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

export const volcanicPlanetFragmentShader = `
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

    // Large volcanic terrain structures
    float terrain = fbm(p * 7.0);

    // Smaller rocky surface details
    float rockDetail = fbm(p * 55.0);

    float fineDetail = noise(p * 120.0);

    // Distort the terrain to create irregular cracks
    vec3 warpedPosition = p * 11.0;

    warpedPosition += vec3(
      fbm(p * 5.0),
      fbm(p * 5.0 + vec3(12.0)),
      fbm(p * 5.0 + vec3(24.0))
    ) * 2.5;

    float crackNoise = fbm(warpedPosition);

    float crackDistance = abs(
      crackNoise - 0.46
    );

    // Thin volcanic fractures
    float cracks = 1.0 - smoothstep(
      0.008,
      0.035,
      crackDistance
    );

    // Restrict lava to selected volcanic regions
    float volcanicMask = smoothstep(
      0.32,
      0.58,
      terrain
    );

    cracks *= volcanicMask;

    // Rocky surface colors
    vec3 blackRock = vec3(
      0.012,
      0.008,
      0.006
    );

    vec3 volcanicRock = vec3(
      0.16,
      0.065,
      0.035
    );

    vec3 surface = mix(
      blackRock,
      volcanicRock,
      terrain
    );

    surface *= 0.55 + rockDetail * 1.2;

    surface *= 0.85 + fineDetail * 0.3;

    // Animated magma movement
    float magmaFlow = fbm(
      p * 18.0 +
      vec3(uTime * 0.06)
    );

    float pulse = 0.8 + 0.2 * sin(
      uTime * 0.9 +
      magmaFlow * 12.0
    );

    // Lava temperature colors
    vec3 deepRed = vec3(
      0.8,
      0.025,
      0.002
    );

    vec3 hotOrange = vec3(
      2.5,
      0.45,
      0.015
    );

    vec3 hotYellow = vec3(
      3.0,
      1.5,
      0.08
    );

    vec3 lavaColor = mix(
      deepRed,
      hotOrange,
      magmaFlow
    );

    lavaColor = mix(
      lavaColor,
      hotYellow,
      smoothstep(
        0.55,
        0.8,
        magmaFlow
      )
    );

    // HDR lava emission
    vec3 emission =
      lavaColor *
      cracks *
      pulse *
      2.0;

    // Solar illumination
    vec3 normal = normalize(
      vWorldNormal
    );

    vec3 lightDirection = normalize(
      uSunPosition - vWorldPosition
    );

    float diffuse = max(
      dot(normal, lightDirection),
      0.0
    );

    float illumination =
      0.18 + diffuse * 1.25;

    // Combine illuminated rocks and glowing lava
    vec3 finalColor =
      surface * illumination +
      emission;

    gl_FragColor = vec4(
      finalColor,
      1.0
    );

    #include <colorspace_fragment>
  }
`;