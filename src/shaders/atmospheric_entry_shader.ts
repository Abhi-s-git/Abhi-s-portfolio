export const atmosphericEntryVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const atmosphericEntryFragmentShader = `
  uniform float uTime;
  uniform float uProgress;
  uniform float uAspect;
  uniform vec3 uColor;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(
      sin(dot(p, vec2(127.1, 311.7)))
      * 43758.5453
    );
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        hash(i),
        hash(i + vec2(1.0, 0.0)),
        u.x
      ),
      mix(
        hash(i + vec2(0.0, 1.0)),
        hash(i + vec2(1.0, 1.0)),
        u.x
      ),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv - 0.5;

    uv.x *= uAspect;

    float radius = length(uv);

    float angle = atan(uv.y, uv.x);

    float progress = clamp(
      uProgress,
      0.0,
      1.0
    );

    // Atmospheric turbulence

    float turbulence = noise(
      uv * 7.0 + vec2(uTime * 0.3, -uTime * 0.4)
    );

    turbulence += noise(
      uv * 16.0 - uTime * 0.6
    ) * 0.35;

    // Peripheral atmospheric glow

    float edgeGlow = smoothstep(
      0.12,
      0.8,
      radius
    );

    // Radial plasma streaks

    float streakNoise = noise(
      vec2(
        angle * 30.0,
        radius * 8.0 - uTime * 5.0
      )
    );

    float streaks = pow(
      streakNoise,
      9.0
    );

    streaks *= smoothstep(
      0.12,
      0.7,
      radius
    );

    // Moving atmospheric particles

    vec2 particleUV = vec2(
      angle * 25.0,
      radius * 18.0 - uTime * 7.0
    );

    float particles = pow(
      noise(particleUV),
      20.0
    );

    // Gradual entry intensity

    float intensity = sin(
      progress * 3.14159265
    );

    float haze =
      edgeGlow *
      turbulence *
      intensity *
      0.65;

    float plasma =
      streaks *
      intensity *
      1.4;

    vec3 color =
      uColor * haze +
      uColor * plasma +
      vec3(1.0, 0.9, 0.75) *
      particles *
      intensity;

    float alpha = clamp(
      haze + plasma + particles * intensity,
      0.0,
      0.85
    );

    gl_FragColor = vec4(
      color,
      alpha
    );
  }
`;