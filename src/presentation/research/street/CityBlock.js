/** The part of the street that does not move: the ground, the ring road, the square in the middle and the buildings behind it. */
import { ExtrudeGeometry, Group, InstancedMesh, Matrix4, Mesh, PlaneGeometry, Shape, ShapeGeometry } from "three";
import Route from "./Route.js";

export default class CityBlock {
  static #ROAD_WIDTH = 2;
  static #GROUND = { left: -8.3, right: 8.3, back: -7.6, front: 5.1, radius: 1.2, depth: 0.5 };
  static #BUILDINGS = [
    { x: -6.6, width: 2.4, depth: 2, height: 2.7, columns: 3, rows: 4 },
    { x: -3.8, width: 2.4, depth: 2, height: 4.3, columns: 3, rows: 6 },
    { x: -0.9, width: 2.8, depth: 2, height: 3.2, columns: 4, rows: 4 },
    { x: 2.1, width: 2.6, depth: 2, height: 5, columns: 3, rows: 7 },
    { x: 5.7, width: 4, depth: 2, height: 2.8, columns: 5, rows: 4 },
  ];

  static #BUILDING_Z = -6.1;

  road = new Route(6.2, 3.3, 1.9);
  path = new Route(4.1, 1.35, 0.8);
  model = new Group();
  corners;

  #kit;

  constructor(kit) {
    this.#kit = kit;
    this.corners = this.#listCorners();
    this.model.add(
      this.#createGround(),
      this.#createRing(this.road, CityBlock.#ROAD_WIDTH, "road", 0.01),
      this.#createDashes(),
      ...CityBlock.#BUILDINGS.map(({ x, width, depth, height }) => (
        kit.box("paper", [width, height, depth], [x, 0, CityBlock.#BUILDING_Z])
      )),
      this.#createWindows(),
      ...[-2.4, 0, 2.4].flatMap((x) => this.#createTree(x)),
    );
  }

  #createTree(x) {
    return [
      this.#kit.cone("ink", [0.05, 0.05, 0.5], [x, 0, 0]),
      this.#kit.ball("glass", 0.44, [x, 0.8, 0]),
    ];
  }

  #createGround() {
    const { left, right, back, front, radius, depth } = CityBlock.#GROUND;
    const shape = this.#roundedShape((right - left) / 2, (front - back) / 2, radius);
    const geometry = new ExtrudeGeometry(shape, { depth, bevelEnabled: false }).rotateX(-Math.PI / 2);
    const ground = new Mesh(geometry, this.#kit.material("paper"));
    ground.position.set((left + right) / 2, -depth, (front + back) / 2);
    ground.receiveShadow = true;
    return ground;
  }

  #createRing({ halfWidth, halfDepth, radius }, width, color, y) {
    const half = width / 2;
    const shape = this.#roundedShape(halfWidth + half, halfDepth + half, radius + half);
    shape.holes.push(this.#roundedShape(halfWidth - half, halfDepth - half, radius - half));
    const ring = new Mesh(new ShapeGeometry(shape, 12).rotateX(-Math.PI / 2), this.#kit.material(color));
    ring.position.y = y;
    ring.receiveShadow = true;
    return ring;
  }

  #createDashes() {
    const count = Math.round(this.road.length / 1.3);
    const geometry = new PlaneGeometry(0.6, 0.09).rotateX(-Math.PI / 2);
    return this.#repeat(geometry, "paper", count, (index) => {
      const { x, z, angle } = this.road.at((index * this.road.length) / count);
      return new Matrix4().makeRotationY(angle).setPosition(x, 0.02, z);
    });
  }

  #createWindows() {
    const places = CityBlock.#BUILDINGS.flatMap(({ x, width, depth, height, columns, rows }) => (
      Array.from({ length: columns * rows }, (_, index) => new Matrix4().setPosition(
        x - width / 2 + (width / columns) * ((index % columns) + 0.5),
        (height / (rows + 0.4)) * (Math.floor(index / columns) + 0.7),
        CityBlock.#BUILDING_Z + depth / 2 + 0.01,
      ))
    ));
    return this.#repeat(new PlaneGeometry(0.36, 0.4), "glass", places.length, (index) => places[index]);
  }

  #repeat(geometry, color, count, placeAt) {
    const mesh = new InstancedMesh(geometry, this.#kit.material(color), count);
    for (let index = 0; index < count; index += 1) mesh.setMatrixAt(index, placeAt(index));
    mesh.receiveShadow = true;
    return mesh;
  }

  #roundedShape(halfWidth, halfDepth, radius) {
    const [x, y] = [halfWidth - radius, halfDepth - radius];
    return new Shape()
      .absarc(x, -y, radius, -Math.PI / 2, 0)
      .absarc(x, y, radius, 0, Math.PI / 2)
      .absarc(-x, y, radius, Math.PI / 2, Math.PI)
      .absarc(-x, -y, radius, Math.PI, Math.PI * 1.5)
      .closePath();
  }

  #listCorners() {
    const { left, right, back, front, depth } = CityBlock.#GROUND;
    const ground = [left, right].flatMap((x) => [back, front].map((z) => [x, -depth, z]));
    const roofs = CityBlock.#BUILDINGS.flatMap(({ x, width, height, depth: size }) => (
      [-1, 1].map((side) => [x + (side * width) / 2, height, CityBlock.#BUILDING_Z - size / 2])
    ));
    return [...ground, ...roofs];
  }
}
