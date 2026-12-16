export const coronaVertexShader = `
  varying vec3 vPosition;

  void main() {
    vPosition = position;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

export const coronaFragmentShader = `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uSunRadius;

  varying vec3 vPosition;

  float hash(vec2 p) {
    return fract(
      sin(dot(p, vec2(127.1, 311.7)))
      * 43758.5453
    );
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        hash(i),
        hash(i + vec2(1.0, 0.0)),
        f.x
      ),
      mix(
        hash(i + vec2(0.0, 1.0)),
        hash(i + vec2(1.0, 1.0)),
        f.x
      ),
      f.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 5; i++) {
      value += noise(p) * amplitude;

      p = p * 2.03 + vec2(7.1, 3.2);

      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec2 p = vPosition.xy / uSunRadius;

    float radius = length(p);

    float angle = atan(p.y, p.x);

    vec2 direction = vec2(
      cos(angle),
      sin(angle)
    );

    float distanceFromSurface =
      max(radius - 1.0, 0.0);

    // Irregular atmospheric turbulence
    float turbulence = fbm(
      direction * 12.0 +
      vec2(uTime * 0.035)
    );

    // Smaller plasma structures
    float fineDetail = fbm(
      direction * 45.0 +
      vec2(
        distanceFromSurface * 12.0,
        uTime * 0.06
      )
    );

    // Large radial plasma streams
    float streamNoise = fbm(
      direction * 7.0 +
      vec2(4.5)
    );

    float streamLength =
      0.10 +
      pow(streamNoise, 2.0) * 0.65;

    float stream = exp(
      -distanceFromSurface /
      streamLength
    );

    stream *=
      pow(streamNoise, 3.0);

    // Bright inner corona
    float innerCorona = exp(
      -distanceFromSurface * 22.0
    );

    // Diffuse outer corona
    float outerCorona = exp(
      -distanceFromSurface * 5.5
    );

    float atmosphericDetail =
      0.55 +
      turbulence * 0.65 +
      fineDetail * 0.2;

    // Thermal color palette
    vec3 hotColor = vec3(
      2.6,
      1.25,
      0.32
    );

    vec3 orangeColor = vec3(
      1.2,
      0.25,
      0.035
    );

    vec3 outerColor = vec3(
      0.35,
      0.055,
      0.008
    );

    vec3 color =
      hotColor *
      innerCorona *
      0.55;

    color +=
      orangeColor *
      outerCorona *
      0.22;



color *= 0.85 + turbulence * 0.15;

    // Smoothly hide the corona
    // inside the solar surface
    float innerMask = smoothstep(
      0.96,
      1.015,
      radius
    );

    // Prevent visible geometry boundaries
    float outerMask =
      1.0 - smoothstep(
        1.65,
        2.0,
        radius
      );

    color *=
      innerMask *
      outerMask *
      uIntensity;

    if (
      max(max(color.r, color.g), color.b)
      < 0.001
    ) {
      discard;
    }

    gl_FragColor = vec4(
      color,
      1.0
    );

    #include <colorspace_fragment>
  }
`;