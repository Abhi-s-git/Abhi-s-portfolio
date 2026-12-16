export const milkyWayVertexShader = `
  varying vec3 vPosition;

  void main() {
    vPosition = position;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

export const milkyWayFragmentShader = `
  uniform float uIntensity;

  varying vec3 vPosition;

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
      value += noise(p) * amplitude;

      p = p * 2.03 + vec3(7.1, 3.2, 9.4);

      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec3 direction = normalize(vPosition);

    // Irregular galactic plane
    float distortion =
      (fbm(direction * 7.0) - 0.5) * 0.16;

    float latitude =
      abs(direction.y + distortion);

    // Broad galactic band
    float broadBand = exp(
      -latitude * latitude * 28.0
    );

    // Dense inner galactic region
    float centralBand = exp(
      -latitude * latitude * 110.0
    );

    // Large interstellar clouds
    float largeClouds = fbm(
      direction * 12.0
    );

    // Smaller stellar structures
    float fineClouds = fbm(
      direction * 55.0
    );

    // High-frequency dust structures
    float dust = fbm(
      direction * 95.0
    );

    // Uneven galactic density
    float cloudDensity = smoothstep(
      0.28,
      0.72,
      largeClouds
    );

    float fineDensity = smoothstep(
      0.30,
      0.75,
      fineClouds
    );

    // Dark interstellar dust lanes
    float dustLanes = smoothstep(
      0.40,
      0.66,
      dust
    );

    float centralDust =
      centralBand * dustLanes * 0.85;

    // Brighter region toward galactic center
    float galacticCenter = pow(
      max(
        dot(
          direction,
          normalize(vec3(0.6, 0.0, -1.0))
        ),
        0.0
      ),
      4.0
    );

    float centerBrightness =
      0.35 + galacticCenter * 0.65;

    // Combined stellar density
    float density =
      broadBand *
      cloudDensity *
      (0.3 + fineDensity * 0.7);

    density +=
      centralBand *
      fineDensity *
      0.4;

    density *= 1.0 - centralDust;

    density *= centerBrightness;

    // Restrained natural color palette
    vec3 coldColor = vec3(
      0.035,
      0.045,
      0.065
    );

    vec3 warmColor = vec3(
      0.12,
      0.105,
      0.085
    );

    vec3 cloudColor = mix(
      coldColor,
      warmColor,
      galacticCenter
    );

    // Diffuse galactic illumination
    vec3 color =
      cloudColor *
      density *
      uIntensity;

    // Small luminous stellar concentrations
    float clusters = pow(
      max(fineClouds, 0.0),
      5.0
    );

    color += vec3(
      0.16,
      0.17,
      0.19
    ) *
    clusters *
    centralBand *
    uIntensity *
    0.35;

    // Transparent boundaries
    float brightness = max(
      max(color.r, color.g),
      color.b
    );

    float alpha = smoothstep(
      0.0005,
      0.018,
      brightness
    );

    if (alpha < 0.002) {
      discard;
    }

    gl_FragColor = vec4(
      color,
      alpha
    );

    #include <colorspace_fragment>
  }
`;