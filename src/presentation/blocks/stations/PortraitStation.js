/** The first station: the portrait. Its face is the last part to come apart, and it has its own motion at rest. */
import { FACE_AREA } from "../../../content/portrait.js";
import PictureStation from "./PictureStation.js";
import PortraitMotion from "./PortraitMotion.js";

export default class PortraitStation extends PictureStation {
  static #COLUMNS = 54;
  static #BODY_SHARE = 0.72;

  face = FACE_AREA;
  motion = new PortraitMotion();

  chooseColumns() {
    return PortraitStation.#COLUMNS;
  }

  createLayout(count) {
    return super.createLayout(count)?.map((block) => ({ ...block, height: this.#rankHeight(block.place) }));
  }

  update(elapsed, view) {
    super.update(elapsed, view);
    this.motion.update(elapsed, view.pointer, this.box);
    this.turn.copy(this.motion.turn);
    this.matrix.premultiply(this.motion.matrix);
  }

  #rankHeight([x, y]) {
    const [left, top, right, bottom] = this.face;
    const fromFace = Math.hypot((2 * x - left - right) / (right - left), (2 * y - top - bottom) / (bottom - top));
    return fromFace < 1.5 ? 1 : (1 - y) * PortraitStation.#BODY_SHARE;
  }
}
