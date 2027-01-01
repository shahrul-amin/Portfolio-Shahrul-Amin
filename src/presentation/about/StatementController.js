/** Fills in the words of the statement as they reach reading height. */
import Interval from "../../domain/Interval.js";
import FrameController from "../core/FrameController.js";

export default class StatementController extends FrameController {
  static #OPACITY = new Interval(0.3, 1);

  #viewport;
  #progress = null;

  constructor({ frameLoop, viewport }) {
    super(frameLoop, viewport.reducedMotion);
    this.#viewport = viewport;
  }

  update() {
    const { top, height } = this.element.getBoundingClientRect();
    const path = new Interval(this.#viewport.height * 0.88, this.#viewport.height * 0.5 - height * 0.5);
    const progress = path.shareOf(top);
    if (progress === this.#progress) return;
    this.#progress = progress;

    const words = [...this.element.children];
    words.forEach((word, index) => {
      const share = Interval.UNIT.clamp(progress * (words.length + 1) - index);
      word.style.opacity = StatementController.#OPACITY.valueAt(share);
    });
  }

  reset() {
    this.#progress = null;
    [...this.element.children].forEach((word) => { word.style.opacity = ""; });
  }
}
