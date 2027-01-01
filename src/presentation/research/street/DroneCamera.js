/** Moves the camera from street level up to a drone's view, and keeps the whole block in the picture at every angle. */
import { Vector3 } from "three";
import Interval from "../../../domain/Interval.js";
import Ease from "../../three/Ease.js";

export default class DroneCamera {
  static #RISE = new Interval(0.17, 0.88);
  static #TURN = new Interval(-0.4, 0.26);
  static #LOOK = 0.14;
  static #MARGIN = 1.03;

  #camera;
  #corners;
  #target;
  #rise;
  #look = new Ease(0, 260);

  constructor(camera, corners) {
    this.#camera = camera;
    this.#corners = corners.map((corner) => new Vector3(...corner));
    this.#target = new Vector3(0, 0.9, -1.2);
  }

  update(elapsed, { height, look }) {
    this.#rise ??= new Ease(height, 220);
    this.#rise.goal = height;
    this.#look.goal = look;

    const share = this.#rise.update(elapsed);
    const rise = DroneCamera.#RISE.valueAt(share);
    const turn = DroneCamera.#TURN.valueAt(share) + this.#look.update(elapsed) * DroneCamera.#LOOK;
    const direction = new Vector3(Math.sin(turn) * Math.cos(rise), Math.sin(rise), Math.cos(turn) * Math.cos(rise));
    const center = this.#target;

    this.#camera.position.copy(center).add(direction);
    this.#camera.lookAt(center);
    this.#camera.updateMatrixWorld();
    this.#fit(direction);
  }

  #fit(direction) {
    const camera = this.#camera;
    const right = new Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
    const up = new Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    const tangent = Math.tan((camera.fov * Math.PI) / 360) / DroneCamera.#MARGIN;
    const points = this.#corners.map((corner) => corner.clone().sub(this.#target));
    const across = points.map((point) => [point.dot(right), point.dot(direction)]);
    const along = points.map((point) => [point.dot(up), point.dot(direction)]);
    const wide = this.#fitAxis(across, tangent * camera.aspect);
    const tall = this.#fitAxis(along, tangent);
    const distance = Math.max(wide.distance, tall.distance);

    camera.position.copy(this.#target)
      .addScaledVector(direction, distance)
      .addScaledVector(right, wide.offset)
      .addScaledVector(up, tall.offset);
    camera.updateMatrixWorld();
  }

  #fitAxis(points, tangent) {
    const high = Math.max(...points.map(([side, depth]) => side + depth * tangent));
    const low = Math.max(...points.map(([side, depth]) => -side + depth * tangent));
    return { distance: (high + low) / 2 / tangent, offset: (high - low) / 2 };
  }
}
