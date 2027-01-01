/** A tracker target measured by its whole element, such as the portrait. */
import TrackerTarget from "./TrackerTarget.js";

export default class ElementTarget extends TrackerTarget {
  measure() {
    return this.element.getBoundingClientRect();
  }
}
