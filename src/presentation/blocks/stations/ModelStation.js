/** A station where the blocks build a 3D object. The object floats and turns to the mouse. */
import { Euler, MathUtils } from "three";
import Ease from "../../three/Ease.js";
import Station from "./Station.js";

export default class ModelStation extends Station {
  static #REACH = 420;

  #form;
  #age = Math.random() * 10;
  #lookX = new Ease(0, 150);
  #lookY = new Ease(0, 150);

  constructor(element, form) {
    super(element);
    this.#form = form;
  }

  createLayout(count) {
    const { blocks } = this.#form;
    return Array.from({ length: count }, (_, rank) => {
      const { place, color } = blocks[Math.floor((rank * blocks.length) / count)];
      return { place, color, cell: [0, 0], scale: 1, height: place[1] + 0.5 };
    });
  }

  update(elapsed, { pointer }) {
    const { pose: [x, y, z], look, sway, cell } = this.#form;
    const { centerX, centerY, width, height } = this.box;
    const size = Math.min(width, height);
    this.#age += elapsed / 1000;
    this.#lookX.goal = pointer ? Math.atan2(pointer.x - centerX, ModelStation.#REACH) : Math.sin(this.#age * 0.7) * 0.5;
    this.#lookY.goal = pointer ? Math.atan2(pointer.y - centerY, ModelStation.#REACH) : Math.sin(this.#age * 0.45) * 0.25;

    this.turn.makeRotationFromEuler(new Euler(
      x + this.#lookY.update(elapsed) * look * 0.8,
      y + this.#lookX.update(elapsed) * look * 0.8 + Math.sin(this.#age * 0.8) * sway,
      z,
      "YXZ",
    ));
    this.block.setScalar(size * cell);
    this.matrix.copy(this.turn).scale(this.block.clone().setScalar(size));
    this.matrix.setPosition(centerX, -centerY + Math.sin(this.#age * 1.6) * MathUtils.clamp(size * 0.03, 0, 10), 0);
  }
}
