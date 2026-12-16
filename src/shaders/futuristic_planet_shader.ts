export const futuristicPlanetVertexShader = `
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

export const futuristicPlanetFragmentShader = `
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

    // Large mechanical terrain regions
    float terrain = fbm(p * 6.0);

    float surfaceDetail = fbm(p * 40.0);

    // Metallic blue surface palette
    vec3 darkMetal = vec3(
      0.008,
      0.018,
      0.035
    );

    vec3 blueMetal = vec3(
      0.035,
      0.12,
      0.24
    );

    vec3 surface = mix(
      darkMetal,
      blueMetal,
      terrain
    );

    surface *= 0.65 + surfaceDetail * 0.8;

    // Mechanical surface panels
    vec3 panelGrid = abs(
      fract(p * 18.0) - 0.5
    );

    float panelDistance = min(
      min(panelGrid.x, panelGrid.y),
      panelGrid.z
    );

    float panelLines = 1.0 - smoothstep(
      0.008,
      0.025,
      panelDistance
    );

    surface *= 1.0 - panelLines * 0.45;

    // Futuristic city districts
    float cityRegions = smoothstep(
      0.43,
      0.65,
      fbm(p * 9.0)
    );

    // Individual illuminated city blocks
    vec3 cityPosition = p * 65.0;

    vec3 cityCell = floor(cityPosition);

    vec3 cityLocal = abs(
      fract(cityPosition) - 0.5
    );

    float cityDistance = max(
      max(cityLocal.x, cityLocal.y),
      cityLocal.z
    );

    float cityBlocks = 1.0 - smoothstep(
      0.22,
      0.40,
      cityDistance
    );

    float cityRandom = step(
      0.48,
      hash(cityCell)
    );

    float cityLights =
      cityBlocks *
      cityRandom *
      cityRegions;

    // Large energy transmission networks
    vec3 networkGrid = abs(
      fract(p * 12.0) - 0.5
    );

    float networkDistance = min(
      min(networkGrid.x, networkGrid.y),
      networkGrid.z
    );

    float network = 1.0 - smoothstep(
      0.004,
      0.018,
      networkDistance
    );

    network *= cityRegions;

    // Animated energy transmission
    float energyPulse = pow(
      0.5 + 0.5 * sin(
        uTime * 1.8 +
        p.x * 18.0 +
        p.y * 24.0 +
        p.z * 12.0
      ),
      3.0
    );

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
      0.22 + diffuse * 1.2;

    // Metallic surface reflections
    vec3 viewDirection = normalize(
      cameraPosition - vWorldPosition
    );

    vec3 halfDirection = normalize(
      lightDirection + viewDirection
    );

    float specular = pow(
      max(dot(normal, halfDirection), 0.0),
      32.0
    ) * diffuse;

    vec3 reflectionColor = vec3(
      0.12,
      0.28,
      0.45
    ) * specular * 0.35;

    // Cyan city illumination
    vec3 cityColor = vec3(
      0.025,
      0.85,
      1.8
    );

    // City lights become more prominent at night
    float nightFactor =
      0.35 + (1.0 - diffuse) * 0.65;

    vec3 cityEmission =
      cityColor *
      cityLights *
      nightFactor *
      1.4;

    // Animated energy networks
    vec3 networkColor = vec3(
      0.02,
      0.45,
      1.3
    );

    vec3 networkEmission =
      networkColor *
      network *
      (0.25 + energyPulse * 0.75) *
      1.5;

    // Final planetary surface
    vec3 finalColor =
      surface * illumination +
      reflectionColor +
      cityEmission +
      networkEmission;

    gl_FragColor = vec4(
      finalColor,
      1.0
    );

    #include <colorspace_fragment>
  }
`;