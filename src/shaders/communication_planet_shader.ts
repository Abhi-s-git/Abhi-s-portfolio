export const communicationPlanetVertexShader = `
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

export const communicationPlanetFragmentShader = `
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

    // Graphite terrain
    float terrain = fbm(p * 8.0);

    float detail = fbm(p * 48.0);

    vec3 graphite = vec3(
      0.018,
      0.021,
      0.026
    );

    vec3 silverMetal = vec3(
      0.22,
      0.24,
      0.28
    );

    vec3 surface = mix(
      graphite,
      silverMetal,
      terrain
    );

    surface *= 0.6 + detail * 0.8;

    // Mechanical surface panels
    vec3 panelGrid = abs(
      fract(p * 20.0) - 0.5
    );

    float panelDistance = min(
      min(panelGrid.x, panelGrid.y),
      panelGrid.z
    );

    float panels = 1.0 - smoothstep(
      0.006,
      0.025,
      panelDistance
    );

    surface *= 1.0 - panels * 0.45;

    // Communication infrastructure
    float communicationRegions = smoothstep(
      0.42,
      0.65,
      fbm(p * 10.0)
    );

    vec3 networkGrid = abs(
      fract(p * 14.0) - 0.5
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

    network *= communicationRegions;

    // Animated signal transmission
    float signal = pow(
      0.5 + 0.5 * sin(
        uTime * 2.0 +
        p.x * 25.0 +
        p.y * 18.0
      ),
      4.0
    );

    vec3 signalColor = vec3(
      0.75,
      0.85,
      1.0
    );

    vec3 emission =
      signalColor *
      network *
      (0.25 + signal * 0.75) *
      1.8;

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
      0.25 + diffuse * 1.2;

    // Metallic highlights
    vec3 viewDirection = normalize(
      cameraPosition - vWorldPosition
    );

    vec3 halfDirection = normalize(
      lightDirection + viewDirection
    );

    float specular = pow(
      max(dot(normal, halfDirection), 0.0),
      48.0
    ) * diffuse;

    vec3 reflection =
      vec3(0.6, 0.65, 0.75) *
      specular *
      0.4;

    vec3 finalColor =
      surface * illumination +
      reflection +
      emission;

    gl_FragColor = vec4(
      finalColor,
      1.0
    );

    #include <colorspace_fragment>
  }
`;