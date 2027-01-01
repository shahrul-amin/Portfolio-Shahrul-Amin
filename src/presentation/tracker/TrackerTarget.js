/** Something the tracker box can surround. Subclasses decide how it is measured. */
import Box from "../../domain/Box.js";
import Interval from "../../domain/Interval.js";

export default class TrackerTarget {
  static #DEFAULT_PADDING = 10;
  static #DEFAULT_TONE = "blue";

  constructor(element) {
    this.element = element;
    this.box = Box.fromRect(this.measure()).expand(Number(element.dataset.trackPad ?? TrackerTarget.#DEFAULT_PADDING));
  }

  get label() {
    return this.element.dataset.track;
  }

  get tone() {
    return this.element.closest("[data-tone]")?.dataset.tone ?? TrackerTarget.#DEFAULT_TONE;
  }

  measure() {
    throw new Error(`${this.constructor.name} must implement measure`);
  }

  isMostlyVisible(top, bottom) {
    const visible = Math.min(this.box.bottom, bottom) - Math.max(this.box.y, top);
    return visible / this.box.height > 0.5;
  }

  isOnTop(viewport) {
    const hit = document.elementFromPoint(
      new Interval(1, viewport.width - 1).clamp(this.box.centerX),
      new Interval(1, viewport.height - 1).clamp(this.box.centerY),
    );
    return Boolean(hit) && (this.element.contains(hit) || hit.contains(this.element));
  }
}
