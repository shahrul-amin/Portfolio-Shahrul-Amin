/** How the portrait moves at rest: one wave runs through it at the start, and it leans towards the mouse while the blocks near the mouse come loose. */
import { Matrix4 } from "three";
import Interval from "../../../domain/Interval.js";
import Ease from "../../three/Ease.js";

export default class PortraitMotion {
  static #WAVE_MS = 1900;
  static #WAVE_DELAY_MS = 500;
  static #TURN = 0.24;
  static #NOD = 0.12;
  static #STILL = 0.004;

  turn = new Matrix4();
  matrix = new Matrix4();

  #age = -PortraitMotion.#WAVE_DELAY_MS;
  #hover = new Ease(0, 190);
  #x = new Ease(0.5, 110);
  #y = new Ease(0.5, 110);

  get hover() {
    return this.#hover.value;
  }

  get wave() {
    return Interval.UNIT.clamp(this.#age / PortraitMotion.#WAVE_MS);
  }

  get pointer() {
    return [this.#x.value, this.#y.value];
  }

  get isStill() {
    return this.hover < PortraitMotion.#STILL && (this.wave === 0 || this.wave === 1);
  }

  update(elapsed, pointer, box) {
    this.#age += elapsed;
    this.#follow(pointer, box);
    const hover = this.#hover.update(elapsed);
    const turnX = (this.#x.update(elapsed) - 0.5) * PortraitMotion.#TURN * hover;
    const turnY = (this.#y.update(elapsed) - 0.5) * PortraitMotion.#NOD * hover;

    this.turn.makeRotationY(turnX).multiply(new Matrix4().makeRotationX(turnY));
    this.matrix.makeTranslation(box.centerX, -box.bottom, 0)
      .multiply(this.turn)
      .multiply(new Matrix4().makeTranslation(-box.centerX, box.bottom, 0));
  }

  #follow(pointer, box) {
    const x = pointer ? (pointer.x - box.x) / box.width : -1;
    const y = pointer ? (pointer.y - box.y) / box.height : -1;
    const isOver = x > 0 && x < 1 && y > 0 && y < 1;
    this.#hover.goal = isOver ? 1 : 0;
    if (!isOver) return;

    if (this.hover < PortraitMotion.#STILL) {
      this.#x.jump(x);
      this.#y.jump(y);
    }
    this.#x.goal = x;
    this.#y.goal = y;
  }
}
