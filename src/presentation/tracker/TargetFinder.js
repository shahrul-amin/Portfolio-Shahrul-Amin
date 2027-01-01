/** Chooses what the tracker box surrounds: the element being pointed at, or else the visible target nearest the reading line. */
import ElementTarget from "./ElementTarget.js";
import TextTarget from "./TextTarget.js";

export default class TargetFinder {
  static #READING_LINE = 0.42;
  static #SELECTOR = "[data-track]:not([data-track-on-point])";

  #viewport;
  #focus;

  constructor(viewport, focus) {
    this.#viewport = viewport;
    this.#focus = focus;
  }

  find() {
    const top = this.#viewport.headerHeight;
    return this.#findPointed(top) ?? this.#findNearest(top);
  }

  #findPointed(top) {
    const { pointed } = this.#focus;
    if (!pointed) return null;

    const target = pointed.isConnected ? this.#createTarget(pointed) : null;
    if (target?.isMostlyVisible(top, this.#viewport.height)) return target;
    this.#focus.release();
    return null;
  }

  #findNearest(top) {
    const line = this.#viewport.height * TargetFinder.#READING_LINE;
    const distance = ({ box }) => Math.abs(box.centerY - line);

    return [...document.querySelectorAll(TargetFinder.#SELECTOR)]
      .map((element) => this.#createTarget(element))
      .filter((target) => target.isMostlyVisible(top, this.#viewport.height))
      .sort((a, b) => distance(a) - distance(b))
      .find((target) => target.isOnTop(this.#viewport));
  }

  #createTarget(element) {
    return "trackElement" in element.dataset ? new ElementTarget(element) : new TextTarget(element);
  }
}
