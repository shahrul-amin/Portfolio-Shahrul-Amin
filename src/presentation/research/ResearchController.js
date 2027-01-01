/** Moves through the research steps as the pinned section scrolls, and opens a step when it is chosen. */
import Store from "../../application/Store.js";
import Interval from "../../domain/Interval.js";
import { STEPS } from "../../content/research.js";
import FrameController from "../core/FrameController.js";

export default class ResearchController extends FrameController {
  static #STEP_RANGE = new Interval(0, STEPS.length - 1);

  step = new Store(0);

  #scroller;
  #viewport;

  constructor({ frameLoop, scroller, viewport }) {
    super(frameLoop, viewport.unpinned);
    this.#scroller = scroller;
    this.#viewport = viewport;
  }

  update() {
    const { top, distance } = this.#measure();
    this.step.set(ResearchController.#STEP_RANGE.clamp(Math.floor((-top / distance) * STEPS.length)));
  }

  open(index) {
    if (this.#viewport.unpinned.matches) {
      this.step.set(index);
      return;
    }
    const { top, distance } = this.#measure();
    this.#scroller.scrollTo(top + this.#viewport.scrollY + distance * ((index + 0.5) / STEPS.length));
  }

  #measure() {
    const { top, height } = this.element.getBoundingClientRect();
    return { top, distance: height - this.#viewport.height };
  }
}
