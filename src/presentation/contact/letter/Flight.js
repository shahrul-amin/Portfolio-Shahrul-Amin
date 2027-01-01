/** The way the paper plane leaves: a small dip, then up and off the left edge. It gives the position and the direction of the nose. */
import { CatmullRomCurve3, Matrix4, Quaternion, Vector3 } from "three";

export default class Flight {
  static #DURATION_MS = 1700;
  static #ROOF = new Vector3(0.1, 0.62, 0.78);

  #curve;
  #age = 0;

  constructor(start, size) {
    const at = (x, y, z) => new Vector3(start.x + x * size, start.y + y * size, z * size);
    const exit = -(start.x / size + 2.5);
    this.#curve = new CatmullRomCurve3([
      at(0, 0, 0), at(0.35, -0.5, 0.4), at(-0.9, -0.35, 0.9), at(exit * 0.5, 0.9, 0.5), at(exit, 2.6, -0.5),
    ]);
  }

  get isOver() {
    return this.#age >= Flight.#DURATION_MS;
  }

  get #share() {
    const share = Math.min(1, this.#age / Flight.#DURATION_MS);
    return share * share * (1.6 - 0.6 * share);
  }

  update(elapsed) {
    this.#age += elapsed;
  }

  get position() {
    return this.#curve.getPointAt(this.#share);
  }

  get rotation() {
    return Flight.pointNose(this.#curve.getTangentAt(Math.max(this.#share, 0.12)));
  }

  static pointNose(direction) {
    const nose = direction.clone().normalize();
    const wing = new Vector3().crossVectors(nose, Flight.#ROOF).normalize();
    const roof = new Vector3().crossVectors(wing, nose);
    return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(wing, nose, roof));
  }
}
