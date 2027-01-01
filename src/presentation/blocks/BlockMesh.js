/** All the blocks as one mesh. It stores where each block comes from and goes to, and hands the rest to the GPU. */
import {
  BoxGeometry, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Texture, Vector2, Vector3, Vector4, Matrix3, Matrix4,
} from "three";
import { PALETTE } from "../three/palette.js";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./blockShaders.js";

export default class BlockMesh {
  static #COUNT = 3200;
  static #MIX = 0.35;
  static #SIZES = { FromPlace: 3, ToPlace: 3, FromColor: 3, ToColor: 3, FromCell: 2, ToCell: 2, Scale: 2, Order: 1, Random: 4 };
  static #COLORS = Object.fromEntries(Object.entries(PALETTE).map(([name, hex]) => [name, BlockMesh.#parse(hex)]));
  static #NOWHERE = { place: [0.5, 0.5, 0], color: "ink", cell: [0, 0], scale: 0, height: 0 };

  #attributes;
  #uniforms;
  #randoms = Array.from({ length: BlockMesh.#COUNT }, () => [0, 0, 0, 0].map(Math.random));
  #layouts = new WeakMap();
  #shown = [];

  constructor() {
    const geometry = new InstancedBufferGeometry().copy(new BoxGeometry(1, 1, 1));
    geometry.instanceCount = BlockMesh.#COUNT;
    this.#attributes = Object.fromEntries(Object.entries(BlockMesh.#SIZES).map(([name, size]) => {
      const attribute = new InstancedBufferAttribute(new Float32Array(BlockMesh.#COUNT * size), size);
      geometry.setAttribute(`a${name}`, attribute);
      return [name, attribute];
    }));
    this.#uniforms = this.#createUniforms();
    this.#write("Random", (rank) => this.#randoms[rank]);
    this.mesh = new Mesh(geometry, new ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      premultipliedAlpha: true,
      uniforms: this.#uniforms,
    }));
    this.mesh.frustumCulled = false;
  }

  connect(from, to, isSettling) {
    if (isSettling) [from, to].filter(({ isLive }) => isLive).forEach((station) => this.#layouts.delete(station));
    const layouts = [from, to].map((station) => this.#layOut(station));
    if (layouts.every((layout, index) => layout === this.#shown[index])) return;
    const [a, b] = layouts.map((layout) => layout ?? { at: () => BlockMesh.#NOWHERE });
    this.#shown = layouts;

    this.#write("FromPlace", (rank) => a.at(rank).place);
    this.#write("ToPlace", (rank) => b.at(rank).place);
    this.#write("FromColor", (rank) => BlockMesh.#COLORS[a.at(rank).color]);
    this.#write("ToColor", (rank) => BlockMesh.#COLORS[b.at(rank).color]);
    this.#write("FromCell", (rank) => a.at(rank).cell);
    this.#write("ToCell", (rank) => b.at(rank).cell);
    this.#write("Scale", (rank) => [a.at(rank).scale, b.at(rank).scale]);
    this.#write("Order", (rank) => [this.#chooseOrder(a.at(rank), rank)]);
  }

  set({ from, to, share, spread, isFar, cover }) {
    const { motion } = from;
    this.#assign({
      uFrom: from.matrix, uTo: to.matrix, uFromBlock: from.block, uToBlock: to.block,
      uFromGrid: from.grid, uToGrid: to.grid, uShade: [from.shade, to.shade],
      uFromMap: from.map, uToMap: to.map,
      uShare: share, uSpread: spread, uIsFar: isFar ? 1 : 0, uCover: cover,
      uFan: to.subject.x < from.subject.x ? 1 : 0,
      uFace: motion ? from.face : [0, 0, 0, 0],
      uPointer: motion?.pointer ?? [0, 0], uHover: motion?.hover ?? 0, uWave: motion?.wave ?? 0,
    });
    this.#uniforms.uFromTurn.value.setFromMatrix4(from.turn);
    this.#uniforms.uToTurn.value.setFromMatrix4(to.turn);
  }

  #layOut(station) {
    if (!this.#layouts.get(station)) this.#layouts.set(station, station.createLayout(BlockMesh.#COUNT));
    return this.#layouts.get(station);
  }

  #chooseOrder({ height }, rank) {
    if (height === 1) return 1 - this.#randoms[rank][0] * 0.08;
    return height * (1 - BlockMesh.#MIX) + this.#randoms[rank][0] * BlockMesh.#MIX;
  }

  #write(name, read) {
    const attribute = this.#attributes[name];
    for (let rank = 0; rank < BlockMesh.#COUNT; rank += 1) attribute.array.set(read(rank), rank * attribute.itemSize);
    attribute.needsUpdate = true;
  }

  #assign(values) {
    Object.entries(values).forEach(([name, value]) => {
      const uniform = this.#uniforms[name];
      if (Array.isArray(value)) uniform.value.fromArray(value);
      else uniform.value = value ?? uniform.value;
    });
  }

  #createUniforms() {
    const empty = { uFromMap: new Texture(), uToMap: new Texture() };
    const values = {
      uFrom: new Matrix4(), uTo: new Matrix4(), uFromTurn: new Matrix3(), uToTurn: new Matrix3(),
      uFromBlock: new Vector3(), uToBlock: new Vector3(), uFromGrid: new Vector2(), uToGrid: new Vector2(),
      uShade: new Vector2(), uFace: new Vector4(), uPointer: new Vector2(),
      uShare: 0, uSpread: 0, uIsFar: 0, uFan: 0, uCover: 0, uHover: 0, uWave: 0, ...empty,
    };
    return Object.fromEntries(Object.entries(values).map(([name, value]) => [name, { value }]));
  }

  static #parse(hex) {
    return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  }
}
