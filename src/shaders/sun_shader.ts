export const sunVertexShader = `
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec3 vViewDirection;

  void main() {
    vPosition = position;
    vNormal = normalize(normalMatrix * normal);

    vec4 viewPosition =
      modelViewMatrix * vec4(position, 1.0);

    vViewDirection = normalize(-viewPosition.xyz);

    gl_Position = projectionMatrix * viewPosition;
  }
`;

export const sunFragmentShader = `
  uniform float uTime;

  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec3 vViewDirection;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;

    return fract(p.x * p.y * p.z *
      (p.x + p.y + p.z));
  }

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        mix(hash(i),
            hash(i + vec3(1,0,0)), f.x),

        mix(hash(i + vec3(0,1,0)),
            hash(i + vec3(1,1,0)), f.x),

        f.y
      ),

      mix(
        mix(hash(i + vec3(0,0,1)),
            hash(i + vec3(1,0,1)), f.x),

        mix(hash(i + vec3(0,1,1)),
            hash(i + vec3(1,1,1)), f.x),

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

      p *= 2.03;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec3 p = normalize(vPosition);

    float time = uTime * 0.12;

    // Large moving plasma structures
    float plasma = fbm(
      p * 5.0 + vec3(time, time * 0.4, 0.0)
    );

    // Distorted plasma flow
    vec3 flow = vec3(
      fbm(p * 4.0 + time),
      fbm(p * 4.0 + 12.0 - time),
      fbm(p * 4.0 + 24.0 + time)
    );

    float turbulence = fbm(
      p * 12.0 + flow * 3.5
    );

    // Fine solar granulation
    float granulation = noise(
      p * 90.0 + flow * 5.0
    );

    // Combine different surface structures
    float energy =
      plasma * 0.45 +
      turbulence * 0.40 +
      granulation * 0.15;

    // Solar color palette
    vec3 darkRed = vec3(0.45, 0.015, 0.001);
    vec3 orange = vec3(1.0, 0.16, 0.005);
    vec3 gold = vec3(1.0, 0.55, 0.04);
    vec3 hotYellow = vec3(1.0, 0.9, 0.4);

    vec3 color = mix(
      darkRed,
      orange,
      smoothstep(0.15, 0.45, energy)
    );

    color = mix(
      color,
      gold,
      smoothstep(0.38, 0.65, energy)
    );

    color = mix(
      color,
      hotYellow,
      smoothstep(0.58, 0.85, energy)
    );

    // Solar limb darkening
    float facing = max(
      dot(
        normalize(vNormal),
        normalize(vViewDirection)
      ),
      0.0
    );

    float limbDarkening =
      0.45 + 0.55 * pow(facing, 0.5);

    color *= limbDarkening;

    // Small surface brightness variations
    color *= 0.85 + granulation * 0.3;

    // HDR surface intensity
    color *= 2.2;

    gl_FragColor = vec4(color, 1.0);

    #include <colorspace_fragment>
  }
`;