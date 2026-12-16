export const nebulaVertexShader = `
  varying vec3 vPosition;

  void main() {
    vPosition = position;

    gl_Position = projectionMatrix
      * modelViewMatrix
      * vec4(position, 1.0);
  }
`;

export const nebulaFragmentShader = `
  uniform float uTime;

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
      value += amplitude * noise(p);

      p *= 2.0;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {

    // Sample the surrounding space
    vec3 direction = normalize(vPosition);

    vec3 p = direction * 5.0;

    // Extremely slow nebula movement
    p.x += uTime * 0.008;

    // Generate procedural cloud patterns
    float cloud = fbm(p);

    float detail = fbm(p * 2.5 + 4.0);

    // Calculate cloud density
    float density = smoothstep(
      0.38,
      0.78,
      cloud * 0.8 + detail * 0.2
    );

    // Near-black monochromatic color palette
    vec3 deepSpace = vec3(
      0.0005,
      0.0005,
      0.0005
    );

    vec3 darkCloud = vec3(
      0.003,
      0.003,
      0.003
    );

    // Blend subtle dark cloud patterns
    vec3 nebulaColor = mix(
      deepSpace,
      darkCloud,
      detail
    );

    // Almost completely black background
    vec3 background = vec3(
      0.0001,
      0.0001,
      0.0001
    );

    // Keep nebula visibility extremely low
    vec3 finalColor =
      background +
      nebulaColor * density * 0.15;

    gl_FragColor = vec4(finalColor, 1.0);

    #include <colorspace_fragment>
  }
`;