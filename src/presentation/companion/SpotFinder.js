/** Finds where the travelling object belongs now: the spot of the part being read, or the dock in the margin while that spot is out of view. */
import Box from "../../domain/Box.js";

export default class SpotFinder {
  static #READING_LINE = 0.6;
  static #SELECTOR = "[data-form]";

  #viewport;
  #dock;

  constructor(viewport, dock) {
    this.#viewport = viewport;
    this.#dock = dock;
  }

  find() {
    const line = this.#viewport.height * SpotFinder.#READING_LINE;
    const spots = [...document.querySelectorAll(SpotFinder.#SELECTOR)];
    const current = spots.findLast((spot, index) => index === 0 || spot.parentElement.getBoundingClientRect().top < line);
    const box = Box.fromRect(current.getBoundingClientRect());
    const isInView = this.#isInView(box);
    return { form: current.dataset.form, box: isInView ? box : Box.fromRect(this.#dock.getBoundingClientRect()), isInView };
  }

  #isInView({ width, centerY }) {
    return width > 0 && centerY > this.#viewport.headerHeight && centerY < this.#viewport.height;
  }
}
