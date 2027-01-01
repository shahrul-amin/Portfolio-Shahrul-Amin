/** Sends the tracker box to the tool that is tapped. With a mouse the brackets around the mouse do this, unless the visitor asks for less motion. */
import Controller from "../core/Controller.js";

export default class ToolPointerController extends Controller {
  #trackerFocus;
  #viewport;

  constructor({ trackerFocus, viewport }) {
    super();
    this.#viewport = viewport;
    this.#trackerFocus = trackerFocus;
  }

  onAttach() {
    this.listen(this.element, "pointerover", this.#point);
    this.listen(this.element, "pointerdown", this.#point);
    this.listen(this.element, "pointerleave", this.#leave);
  }

  #point = (event) => {
    if (event.pointerType === "mouse" && !this.#viewport.reducedMotion.matches) return;
    this.#trackerFocus.pointAt(event.target.closest("[data-track-on-point]"));
  };

  #leave = (event) => {
    if (event.pointerType === "mouse") this.#trackerFocus.release();
  };
}
