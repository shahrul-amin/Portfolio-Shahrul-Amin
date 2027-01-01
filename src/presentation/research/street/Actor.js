/** One moving object in the street. It follows its route and knows which rectangle it fills on screen. */
import { Vector3 } from "three";
import Box from "../../../domain/Box.js";

export default class Actor {
  static #STRIDE = 7;
  static #SWING = 0.5;

  #model;
  #route;
  #speed;
  #distance;
  #legs;
  #corners;

  constructor({ model, route, start, speed }) {
    this.#model = model;
    this.#route = route;
    this.#speed = speed;
    this.#distance = start * route.length;
    this.#legs = model.children.filter(({ name }) => name === "leg");
    this.#corners = this.#collectCorners();
    this.move(0);
  }

  move(seconds) {
    this.#distance += this.#speed * seconds;
    const { x, z, angle } = this.#route.at(this.#distance);
    this.#model.position.set(x, this.#model.position.y, z);
    this.#model.rotation.y = angle;
    this.#legs.forEach((leg, index) => {
      leg.rotation.z = Math.sin(this.#distance * Actor.#STRIDE + index * Math.PI) * Actor.#SWING;
    });
    this.#model.updateMatrixWorld();
  }

  measure(camera, width, height) {
    const point = new Vector3();
    let [left, top, right, bottom] = [Infinity, -Infinity, -Infinity, Infinity];

    this.#corners.forEach((corner) => {
      point.copy(corner).applyMatrix4(this.#model.matrixWorld).project(camera);
      left = Math.min(left, point.x);
      right = Math.max(right, point.x);
      bottom = Math.min(bottom, point.y);
      top = Math.max(top, point.y);
    });

    return Box.fromCorners(
      { x: ((left + 1) / 2) * width, y: ((1 - top) / 2) * height },
      { x: ((right + 1) / 2) * width, y: ((1 - bottom) / 2) * height },
    );
  }

  #collectCorners() {
    const corners = new Map();
    this.#model.updateMatrixWorld(true);
    const toModel = this.#model.matrixWorld.clone().invert();

    this.#model.traverse(({ geometry, matrixWorld }) => {
      if (!geometry) return;
      const { position } = geometry.attributes;
      for (let index = 0; index < position.count; index += 1) {
        const corner = new Vector3().fromBufferAttribute(position, index).applyMatrix4(matrixWorld).applyMatrix4(toModel);
        corners.set(corner.toArray().map((value) => value.toFixed(2)).join(), corner);
      }
    });
    return [...corners.values()];
  }
}
