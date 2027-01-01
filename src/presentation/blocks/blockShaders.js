/** The GPU code for the blocks. Every block has a place at the station it leaves and one at the station it goes to, and the scroll position moves it between them. Lengths are in CSS pixels. */
export const VERTEX_SHADER = `
  uniform mat4 uFrom;
  uniform mat4 uTo;
  uniform mat3 uFromTurn;
  uniform mat3 uToTurn;
  uniform vec3 uFromBlock;
  uniform vec3 uToBlock;
  uniform vec2 uFromGrid;
  uniform vec2 uToGrid;
  uniform vec4 uFace;
  uniform vec2 uPointer;
  uniform float uShare;
  uniform float uSpread;
  uniform float uIsFar;
  uniform float uFan;
  uniform float uCover;
  uniform float uHover;
  uniform float uWave;

  attribute vec3 aFromPlace;
  attribute vec3 aToPlace;
  attribute vec3 aFromColor;
  attribute vec3 aToColor;
  attribute vec2 aFromCell;
  attribute vec2 aToCell;
  attribute vec2 aScale;
  attribute float aOrder;
  attribute vec4 aRandom;

  varying vec2 vFromUv;
  varying vec2 vToUv;
  varying vec3 vFromColor;
  varying vec3 vToColor;
  varying vec3 vNormal;
  varying float vIsSide;
  varying float vBlend;

  const float WINDOW = 0.46;
  const float PI = 3.14159265;

  mat3 rotateAround(vec3 axis, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    vec3 a = axis * (1.0 - c);
    return mat3(
      a.x * axis.x + c, a.x * axis.y + axis.z * s, a.x * axis.z - axis.y * s,
      a.y * axis.x - axis.z * s, a.y * axis.y + c, a.y * axis.z + axis.x * s,
      a.z * axis.x + axis.y * s, a.z * axis.y - axis.x * s, a.z * axis.z + c
    );
  }

  vec2 readPicture(vec2 cell, vec2 grid) {
    vec2 uv = (cell + 0.5 + vec2(position.x, -position.y) * 0.98) / max(grid, vec2(1.0));
    return vec2(uv.x, 1.0 - min(uv.y, 0.999));
  }

  float measureLooseness(vec2 share) {
    vec2 away = (share - uPointer) * vec2(1.0, uFromGrid.y / uFromGrid.x) / 0.2;
    float waveDistance = (1.0 - share.y) - mix(-0.35, 1.35, uWave);
    float loose = clamp(uHover * exp(-dot(away, away)) + exp(-waveDistance * waveDistance / 0.016), 0.0, 1.0);
    vec2 fromFace = (share - (uFace.xy + uFace.zw) * 0.5) / ((uFace.zw - uFace.xy) * 0.5);
    return loose * smoothstep(1.0, 1.5, length(fromFace));
  }

  void main() {
    float share = clamp((uShare - aOrder * (1.0 - WINDOW)) / WINDOW, 0.0, 1.0);
    float moved = share * share * (3.0 - 2.0 * share);
    float air = sin(moved * PI);
    float fromPicture = step(0.5, uFromGrid.x);
    float toPicture = step(0.5, uToGrid.x);

    float loose = uFace.z > 0.0 ? measureLooseness(aFromPlace.xy) * (1.0 - moved) : 0.0;
    float lift = loose * mix(0.02, 0.16, aRandom.x) * uFromBlock.x * uFromGrid.x;
    vec3 fromSize = uFromBlock * aScale.x * (1.0 - 0.24 * loose);
    vec3 toSize = uToBlock * aScale.y;
    fromSize.z = mix(fromSize.z, max(lift, fromSize.z * smoothstep(0.0, 0.15, moved)), fromPicture);
    toSize.z *= mix(1.0, smoothstep(0.0, 0.15, 1.0 - moved), toPicture);

    vec3 fromCenter = (uFrom * vec4(aFromPlace, 1.0)).xyz;
    vec3 toCenter = (uTo * vec4(aToPlace, 1.0)).xyz;
    fromSize *= -fromCenter.y > uCover ? smoothstep(0.0, 0.3, moved) : 1.0;
    fromCenter += uFromTurn * vec3(0.0, 0.0, fromSize.z * 0.5 * fromPicture);
    toCenter.z += toSize.z * 0.5 * toPicture;

    float half_ = step(0.5, moved);
    vec3 size = mix(mix(fromSize, toSize, moved), mix(fromSize, toSize, half_) * abs(1.0 - 2.0 * moved), uIsFar);
    vec3 path = mix(fromCenter, toCenter, moved);
    path.x = mix(fromCenter.x, toCenter.x, uFan > 0.5 ? pow(moved, 5.0) : 1.0 - pow(1.0 - moved, 5.0));
    vec3 center = mix(path, mix(fromCenter, toCenter, half_), uIsFar);
    center += (aRandom.xyz - vec3(0.5, 0.5, 0.35)) * vec3(1.0, 0.8, 1.3) * uSpread * air;

    mat3 tumble = rotateAround(normalize(aRandom.yzw - 0.5 + 0.001), (aRandom.x - 0.5) * 9.0 * air);
    vec3 corner = position * size;
    vec3 place = center + tumble * mix(uFromTurn * corner, uToTurn * corner, moved);

    vNormal = tumble * normalize(mix(uFromTurn * normal, uToTurn * normal, moved));
    vIsSide = 1.0 - step(0.5, normal.z);
    vBlend = smoothstep(0.2, 0.8, moved);
    vFromUv = readPicture(aFromCell, uFromGrid);
    vToUv = readPicture(aToCell, uToGrid);
    vFromColor = aFromColor;
    vToColor = aToColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(place, 1.0);
  }
`;

export const FRAGMENT_SHADER = `
  uniform sampler2D uFromMap;
  uniform sampler2D uToMap;
  uniform vec2 uFromGrid;
  uniform vec2 uToGrid;
  uniform vec2 uShade;

  varying vec2 vFromUv;
  varying vec2 vToUv;
  varying vec3 vFromColor;
  varying vec3 vToColor;
  varying vec3 vNormal;
  varying float vIsSide;
  varying float vBlend;

  const vec3 SUN = vec3(-0.348, 0.627, 0.696);

  vec4 paint(vec4 picture, vec3 color, float isPicture, float shade) {
    vec3 normal = normalize(vNormal);
    float edgeLight = 0.5 + 0.3 * normal.y - 0.12 * normal.x;
    vec3 edge = picture.rgb * edgeLight + 0.16 * picture.a;
    vec3 flatSide = mix(picture.rgb, edge, vIsSide) * (1.0 - shade);
    vec3 solid = color * (vec3(0.68, 0.69, 0.75) + vec3(0.44, 0.43, 0.38) * max(0.0, dot(normal, SUN)));
    return mix(vec4(solid, 1.0), vec4(flatSide, picture.a), isPicture);
  }

  void main() {
    vec4 from = paint(texture2D(uFromMap, vFromUv), vFromColor, step(0.5, uFromGrid.x), uShade.x);
    vec4 to = paint(texture2D(uToMap, vToUv), vToColor, step(0.5, uToGrid.x), uShade.y);
    vec4 color = mix(from, to, vBlend);
    if (color.a < 0.02) discard;
    gl_FragColor = color;
  }
`;
