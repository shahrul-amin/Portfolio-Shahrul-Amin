/** Moves the brackets around the mouse. On links, buttons, fields and tools they open up to the size of that element, like a detector that has found something. Tools also get a label. */
import Box from "../../domain/Box.js";
import FrameController from "../core/FrameController.js";
import PixelTrail from "./PixelTrail.js";

export default class CursorController extends FrameController {
  static #TARGETS = "a, button:not(:disabled), .field, [data-track-on-point]";
  static #ARROW = { x: -11, y: -7, width: 40, height: 44 };
  static #PADDING = 6;
  static #SQUEEZE = -5;
  static #EASE_MS = 55;

  #viewport;
  #frame;
  #label;
  #trail;
  #point = null;
  #target = null;
  #tone = "blue";
  #box = null;
  #isPressed = false;
  #scrollY = 0;

  constructor({ frameLoop, viewport }) {
    super(frameLoop, viewport.reducedMotion);
    this.#viewport = viewport;
  }

  onAttach() {
    this.#frame = this.part("frame");
    this.#label = this.part("cursor-label");
    this.#trail = new PixelTrail(this.part("pixels"));
    this.listen(window, "pointermove", this.#move);
    this.listen(window, "pointerdown", this.#press);
    this.listen(window, "pointerup", this.#release);
    this.listen(document.documentElement, "pointerleave", this.#leave);
    super.onAttach();
  }

  update(elapsed) {
    if (!this.#point) return;
    this.#lookAgainAfterScroll();

    const goal = this.#findGoal();
    const share = 1 - Math.exp(-elapsed / CursorController.#EASE_MS);
    this.#box = this.#box ? this.#box.approach(goal, share) : goal;
    const { x, y, width, height } = this.#box;

    this.#frame.dataset.tone = this.#tone;
    Object.assign(this.#frame.style, {
      opacity: 1,
      transform: `translate3d(${x}px, ${y}px, 0)`,
      width: `${width}px`,
      height: `${height}px`,
    });
  }

  reset() {
    this.#leave();
  }

  #findGoal() {
    const press = this.#isPressed ? CursorController.#SQUEEZE : 0;
    if (this.#target?.isConnected) {
      return Box.fromRect(this.#target.getBoundingClientRect()).expand(CursorController.#PADDING + press);
    }
    const { x, y, width, height } = CursorController.#ARROW;
    return new Box(this.#point.x + x, this.#point.y + y, width, height).expand(press);
  }

  #lookAgainAfterScroll() {
    const { scrollY } = this.#viewport;
    if (scrollY === this.#scrollY) return;
    this.#scrollY = scrollY;
    this.#look(document.elementFromPoint(this.#point.x, this.#point.y));
  }

  #look(element) {
    this.#target = element?.closest(CursorController.#TARGETS) ?? null;
    this.#label.textContent = this.#target?.dataset.track ?? "";
    this.#tone = element?.closest("[data-tone]")?.dataset.tone ?? "blue";
  }

  #move = (event) => {
    if (event.pointerType !== "mouse" || this.#viewport.reducedMotion.matches) return;
    this.#point = { x: event.clientX, y: event.clientY };
    this.#look(event.target);
    this.#trail.follow(this.#point, this.#tone);
  };

  #press = (event) => {
    if (event.pointerType !== "mouse" || !this.#point) return;
    this.#isPressed = true;
    this.#trail.burst(this.#point, this.#tone);
  };

  #release = () => {
    this.#isPressed = false;
  };

  #leave = () => {
    this.#point = null;
    this.#box = null;
    this.#trail.forget();
    this.#frame.style.opacity = 0;
  };
}
