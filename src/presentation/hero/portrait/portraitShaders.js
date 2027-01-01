/** The GPU code for the portrait blocks: where each block is, and what colour each side has. Lengths are in CSS pixels. */
export const VERTEX_SHADER = `
  uniform vec2 uSize;
  uniform vec2 uGrid;
  uniform vec2 uPointer;
  uniform vec2 uTilt;
  uniform vec4 uFace;
  uniform float uHover;
  uniform float uWave;
  uniform float uScroll;

  attribute vec2 aCell;
  attribute vec4 aRandom;

  varying vec2 vUv;
  varying vec3 vNormal;

  mat3 rotateX(float a) { return mat3(1.0, 0.0, 0.0, 0.0, cos(a), sin(a), 0.0, -sin(a), cos(a)); }
  mat3 rotateY(float a) { return mat3(cos(a), 0.0, -sin(a), 0.0, 1.0, 0.0, sin(a), 0.0, cos(a)); }

  void main() {
    vec2 cell = uSize / uGrid;
    vec2 center = (aCell + 0.5) * cell;
    vec2 share = center / uSize;
    vec2 away = (center - uPointer) / (uSize.x * 0.2);
    float waveDistance = (1.0 - share.y) - mix(-0.35, 1.35, uWave);
    float loose = clamp(uHover * exp(-dot(away, away)) + exp(-waveDistance * waveDistance / 0.016), 0.0, 1.0);
    vec2 fromFace = (share - (uFace.xy + uFace.zw) * 0.5) / ((uFace.zw - uFace.xy) * 0.5);
    loose *= smoothstep(1.0, 1.5, length(fromFace));
    float lift = loose * mix(0.02, 0.16, aRandom.x) * uSize.x;

    float aroundFace = 1.0 - smoothstep(1.0, 2.2, length(fromFace));
    float order = mix(0.62 * mix(1.0 - share.y, aRandom.x, 0.35), 0.8, aroundFace);
    float gone = clamp((uScroll - order) / min(0.38, 1.0 - order), 0.0, 1.0);
    float flight = gone * gone;
    float scale = (1.0 - smoothstep(0.35, 1.0, gone)) * (1.0 - 0.24 * loose);

    vec3 block = vec3(position.xy * cell, position.z * max(lift, cell.x * min(1.0, gone * 8.0)));
    block = rotateY((aRandom.y - 0.5) * 7.0 * flight) * rotateX((aRandom.z - 0.5) * 7.0 * flight) * (block * scale);
    block += vec3(
      (aRandom.y - 0.5) * uSize.x * 1.1,
      (0.15 + aRandom.z * 0.5) * uSize.x,
      aRandom.w * uSize.x * 0.9
    ) * flight;

    vec3 fromPivot = vec3(center.x - uSize.x * 0.5, uSize.y - center.y, 0.0) + block;
    vec3 turned = rotateY(uTilt.x) * rotateX(uTilt.y) * fromPivot;
    vec3 place = turned + vec3(uSize.x * 0.5, -uSize.y, 0.0);

    vec2 corner = (aCell + 0.5 + vec2(position.x, -position.y) * 0.98) / uGrid;
    vUv = vec2(corner.x, 1.0 - min(corner.y, 0.999));
    vNormal = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(place, 1.0);
  }
`;

export const FRAGMENT_SHADER = `
  uniform sampler2D uMap;

  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vec4 color = texture2D(uMap, vUv);
    if (color.a < 0.02) discard;

    float isSide = 1.0 - step(0.5, vNormal.z);
    float light = 0.5 + 0.3 * vNormal.y - 0.12 * vNormal.x;
    vec3 side = color.rgb * light + 0.16 * color.a;
    gl_FragColor = vec4(mix(color.rgb, side, isSide), color.a);
  }
`;
