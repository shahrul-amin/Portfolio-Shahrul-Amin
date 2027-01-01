/** Sends the tracker box to the tool under the pointer. After a tap, the box stays there until another tool is tapped. */
import Controller from "../core/Controller.js";

export default class ToolPointerController extends Controller {
  #trackerFocus;

  constructor({ trackerFocus }) {
    super();
    this.#trackerFocus = trackerFocus;
  }

  onAttach() {
    this.listen(this.element, "pointerover", this.#point);
    this.listen(this.element, "pointerdown", this.#point);
    this.listen(this.element, "pointerleave", this.#leave);
  }

  #point = (event) => {
    this.#trackerFocus.pointAt(event.target.closest("[data-track-on-point]"));
  };

  #leave = (event) => {
    if (event.pointerType === "mouse") this.#trackerFocus.release();
  };
}
