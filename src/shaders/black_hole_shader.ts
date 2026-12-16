export const blackHoleVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

export const blackHoleFragmentShader = `
  uniform float uTime;
  uniform float uIntensity;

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
      p = p * 2.03 + vec2(12.7, 8.3);
      amplitude *= 0.5;
    }

    return value;
  }

  vec3 thermalColor(float heat) {
    vec3 darkRed = vec3(0.32, 0.025, 0.004);
    vec3 orange = vec3(1.5, 0.32, 0.045);
    vec3 gold = vec3(2.4, 1.25, 0.45);
    vec3 whiteHot = vec3(3.2, 2.9, 2.1);

    vec3 color = mix(
      darkRed,
      orange,
      smoothstep(0.0, 0.35, heat)
    );

    color = mix(
      color,
      gold,
      smoothstep(0.25, 0.7, heat)
    );

    return mix(
      color,
      whiteHot,
      smoothstep(0.65, 1.0, heat)
    );
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;

    // Slightly inclined accretion disk
    float tilt = 0.10;

    p = mat2(
      cos(tilt), -sin(tilt),
      sin(tilt), cos(tilt)
    ) * p;

    float r = length(p);

    float shadowRadius = 0.30;

    float shadow = 1.0 - smoothstep(
      shadowRadius - 0.003,
      shadowRadius + 0.003,
      r
    );

    // =================================
    // CONTINUOUS LENSED PLASMA
    // =================================

    float angle = atan(p.y, p.x);

    float arcDistance =
      r - shadowRadius;

    float arcWidth = mix(
      0.085,
      0.135,
      smoothstep(-0.2, 0.4, p.y)
    );

    float arcMask =
      smoothstep(-0.004, 0.012, arcDistance) *
      (1.0 - smoothstep(
        0.025,
        arcWidth,
        arcDistance
      ));

    float arcTurbulence = fbm(
      vec2(
        angle * 8.0 - uTime * 0.12,
        arcDistance * 95.0
      )
    );

    float arcBands =
      0.5 + 0.5 * sin(
        arcDistance * 220.0 +
        arcTurbulence * 9.0
      );

    float arcHeat = 1.0 - smoothstep(
      0.0,
      arcWidth,
      arcDistance
    );

    float arcDensity =
      0.65 +
      arcTurbulence * 0.35 +
      arcBands * 0.12;

    vec3 lensedPlasma =
      thermalColor(arcHeat) *
      arcMask *
      arcDensity;

    // =================================
    // MAIN ACCRETION DISK
    // =================================

    float diskCenter =
      -0.065 + p.x * 0.035;

    vec2 diskPosition = vec2(
      p.x,
      (p.y - diskCenter) * 5.2
    );

    float diskRadius =
      length(diskPosition);

    float diskAngle = atan(
      diskPosition.y,
      diskPosition.x
    );

    float innerDisk = smoothstep(
      0.30,
      0.36,
      diskRadius
    );

    float outerDisk =
      1.0 - smoothstep(
        0.62,
        0.99,
        diskRadius
      );

    float diskMask =
      innerDisk * outerDisk;

    // Differential plasma rotation
    float flowAngle =
      diskAngle -
      uTime * 0.12 /
      max(diskRadius, 0.25);

    vec2 flow = vec2(
      cos(flowAngle),
      sin(flowAngle)
    );

    float turbulence = fbm(
      flow * 7.0 +
      vec2(diskRadius * 35.0)
    );

    float fineDetail = fbm(
      flow * 18.0 +
      vec2(diskRadius * 95.0)
    );

    float diskBands =
      0.5 + 0.5 * sin(
        diskRadius * 180.0 +
        turbulence * 13.0
      );

    float diskDensity =
      0.45 +
      turbulence * 0.35 +
      fineDetail * 0.15 +
      diskBands * 0.15;

    float diskHeat =
      1.0 - smoothstep(
        0.30,
        0.98,
        diskRadius
      );

    vec3 mainDisk =
      thermalColor(diskHeat) *
      diskMask *
      diskDensity;

    // =================================
    // WARPED UPPER DISK CONNECTION
    // =================================

    float normalizedX =
      p.x / 0.70;

    float upperCurve =
      0.36 * exp(
        -normalizedX *
        normalizedX * 3.8
      );

    float bridgeDistance =
      abs(p.y - upperCurve + 0.025);

    float bridge =
      exp(
        -pow(
          bridgeDistance / 0.048,
          2.0
        )
      );

    bridge *=
      1.0 - smoothstep(
        0.48,
        0.85,
        abs(p.x)
      );

    float bridgeNoise = fbm(
      vec2(
        p.x * 35.0 - uTime * 0.1,
        p.y * 100.0
      )
    );

    vec3 bridgePlasma =
      thermalColor(
        0.6 + bridgeNoise * 0.3
      ) *
      bridge *
      (0.5 + bridgeNoise * 0.5);

    // =================================
    // FOREGROUND PLASMA
    // =================================

    float foregroundCenter =
      -0.075 + p.x * 0.035;

    float foregroundDistance =
      abs(p.y - foregroundCenter);

    float foregroundWidth =
      0.035 +
      abs(p.x) * 0.025;

    float foreground = exp(
      -pow(
        foregroundDistance /
        foregroundWidth,
        2.0
      )
    );

    foreground *=
      1.0 - smoothstep(
        0.55,
        0.99,
        abs(p.x)
      );

    float foregroundNoise = fbm(
      vec2(
        p.x * 28.0 - uTime * 0.18,
        p.y * 150.0
      )
    );

    float foregroundHeat =
      0.82 -
      abs(p.x) * 0.45 +
      foregroundNoise * 0.15;

    vec3 foregroundPlasma =
      thermalColor(foregroundHeat) *
      foreground *
      (0.65 + foregroundNoise * 0.5);

    // =================================
    // SOFT OUTER PLASMA GLOW
    // =================================

    float haloDistance =
      abs(r - 0.42);

    float halo = exp(
      -haloDistance * 16.0
    );

    vec3 haloColor =
      vec3(0.24, 0.075, 0.018) *
      halo *
      0.18;

    // Approximate brightness asymmetry
    float beaming =
      0.65 +
      0.55 * smoothstep(
        -0.9,
        0.9,
        p.x
      );

    // Combine rear plasma layers
    vec3 color =
      lensedPlasma * 0.9 +
      mainDisk +
      bridgePlasma * 0.55 +
      haloColor;

    // Dark central shadow
    color *= 1.0 - shadow;

    // Foreground disk crosses the shadow
    color += foregroundPlasma * 1.2;

    color *= beaming * uIntensity;

    float brightness = max(
      max(color.r, color.g),
      color.b
    );

    float alpha = max(
      shadow,
      smoothstep(
        0.004,
        0.12,
        brightness
      )
    );

    alpha *= 1.0 - smoothstep(
      0.94,
      1.0,
      r
    );

    if (alpha < 0.002) {
      discard;
    }

    gl_FragColor = vec4(color, alpha);

    #include <colorspace_fragment>
  }
`;