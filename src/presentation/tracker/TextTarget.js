/** A tracker target measured by its visible words, so the box hugs the text. Text for screen readers only is left out. */
import TrackerTarget from "./TrackerTarget.js";

export default class TextTarget extends TrackerTarget {
  static #range = document.createRange();

  measure() {
    const range = TextTarget.#range;
    range.selectNodeContents(this.element);
    const hidden = this.element.querySelector(".sr-only");
    if (hidden) range.setEndBefore(hidden);
    return range.getBoundingClientRect();
  }
}
