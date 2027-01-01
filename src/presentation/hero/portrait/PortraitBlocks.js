/** The portrait as a grid of blocks. At rest they form the photo exactly. */
import {
  BoxGeometry, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Texture, Vector2, Vector4,
} from "three";
import { FACE_AREA } from "../../../content/portrait.js";
import PortraitPixels from "./PortraitPixels.js";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./portraitShaders.js";

export default class PortraitBlocks {
  static #COLUMNS = 54;
  static #ROWS_BELOW = 2;

  constructor(image) {
    const columns = PortraitBlocks.#COLUMNS;
    const rows = Math.round((columns * image.naturalHeight) / image.naturalWidth);
    this.mesh = new Mesh(this.#createGeometry(image, columns, rows), this.#createMaterial(image, columns, rows));
    this.mesh.frustumCulled = false;
  }

  set(values) {
    const { uniforms } = this.mesh.material;
    Object.entries(values).forEach(([name, value]) => {
      if (Array.isArray(value)) uniforms[name].value.fromArray(value);
      else uniforms[name].value = value;
    });
  }

  place(box) {
    this.mesh.position.set(box.x, -box.y, 0);
    this.set({ uSize: [box.width, box.height] });
  }

  #createGeometry(image, columns, rows) {
    const pixels = new PortraitPixels(image, columns, rows);
    const cells = [];
    const randoms = [];

    for (let row = 0; row < rows + PortraitBlocks.#ROWS_BELOW; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        if (!pixels.isVisible(column, row)) continue;
        cells.push(column, row);
        randoms.push(Math.random(), Math.random(), Math.random(), Math.random());
      }
    }

    const geometry = new InstancedBufferGeometry().copy(new BoxGeometry(1, 1, 1).translate(0, 0, 0.5));
    geometry.instanceCount = cells.length / 2;
    geometry.setAttribute("aCell", new InstancedBufferAttribute(new Float32Array(cells), 2));
    geometry.setAttribute("aRandom", new InstancedBufferAttribute(new Float32Array(randoms), 4));
    return geometry;
  }

  #createMaterial(image, columns, rows) {
    const map = new Texture(image);
    map.premultiplyAlpha = true;
    map.needsUpdate = true;

    return new ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      premultipliedAlpha: true,
      uniforms: {
        uMap: { value: map },
        uSize: { value: new Vector2() },
        uGrid: { value: new Vector2(columns, rows) },
        uPointer: { value: new Vector2() },
        uTilt: { value: new Vector2() },
        uFace: { value: new Vector4(...FACE_AREA) },
        uHover: { value: 0 },
        uWave: { value: 0 },
        uScroll: { value: 0 },
      },
    });
  }
}
