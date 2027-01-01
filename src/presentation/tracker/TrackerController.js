/** Moves the one bounding box that travels between everything marked with `data-track`. */
import Box from "../../domain/Box.js";
import FrameController from "../core/FrameController.js";
import TargetFinder from "./TargetFinder.js";

export default class TrackerController extends FrameController {
  static #EASE_MS = 85;
  static #INTRO_EASE_MS = 240;
  static #INTRO_MS = 1100;
  static #IDLE_CHECK_MS = 200;
  static #SETTLED_PX = 0.2;
  static #EDGE = 8;

  #viewport;
  #focus;
  #finder;
  #label;
  #labelWidth = 0;
  #target = null;
  #box = null;
  #startedAt = 0;
  #checkedAt = 0;
  #view = "";
  #isSettled = false;

  constructor({ frameLoop, viewport, trackerFocus }) {
    super(frameLoop);
    this.#viewport = viewport;
    this.#focus = trackerFocus;
    this.#finder = new TargetFinder(viewport, trackerFocus);
  }

  onAttach() {
    this.#label = this.part("label");
    super.onAttach();
  }

  update(elapsed, now) {
    if (!this.#needsUpdate(now)) return;

    const target = this.#focus.isHidden ? null : this.#finder.find();
    if (!target) {
      this.#hide();
      return;
    }

    this.#box ??= this.#firstBox(target, now);
    if (target.element === this.#target?.element) this.#box = this.#box.follow(this.#target.box, target.box);
    else this.#describe(target);

    this.#target = target;
    this.#ease(elapsed, now);
    this.#draw();
  }

  #needsUpdate(now) {
    const { pointed, isHidden } = this.#focus;
    const view = [this.#viewport.scrollY, this.#viewport.width, this.#viewport.height, isHidden].join();
    const isRecent = now - this.#checkedAt < TrackerController.#IDLE_CHECK_MS;
    const isWanted = pointed && pointed !== this.#target?.element;
    if (this.#isSettled && !isWanted && view === this.#view && isRecent) return false;

    this.#view = view;
    this.#checkedAt = now;
    return true;
  }

  #hide() {
    this.element.style.opacity = 0;
    this.#target = null;
    this.#isSettled = true;
  }

  #firstBox(target, now) {
    const { width, height, scrollY, reducedMotion } = this.#viewport;
    this.#startedAt = now;
    if (reducedMotion.matches || scrollY >= height * 0.3) return target.box;
    return new Box(0, 0, width, height).expand(-TrackerController.#EDGE);
  }

  #describe(target) {
    this.element.dataset.tone = target.tone;
    this.#label.textContent = target.label;
    this.#labelWidth = this.#label.offsetWidth;
  }

  #ease(elapsed, now) {
    const isIntro = now - this.#startedAt < TrackerController.#INTRO_MS;
    const ease = isIntro ? TrackerController.#INTRO_EASE_MS : TrackerController.#EASE_MS;
    const share = this.#viewport.reducedMotion.matches ? 1 : 1 - Math.exp(-elapsed / ease);
    const goal = this.#target.box;

    this.#box = this.#box.approach(goal, share);
    this.#isSettled = this.#box.distanceTo(goal) < TrackerController.#SETTLED_PX;
    if (this.#isSettled) this.#box = goal;
  }

  #draw() {
    const { x, y, width, height, right } = this.#box;
    const edge = TrackerController.#EDGE;
    const pushRight = Math.max(0, edge - (right - this.#labelWidth));
    const pushLeft = Math.max(0, right - (this.#viewport.width - edge));

    Object.assign(this.element.style, {
      opacity: 1,
      transform: `translate3d(${x}px, ${y}px, 0)`,
      width: `${width}px`,
      height: `${height}px`,
    });
    this.#label.style.transform = `translateX(${pushRight - pushLeft}px)`;
  }
}
