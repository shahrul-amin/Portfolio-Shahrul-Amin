/** Condenses the name as the hero scrolls away. */
import Interval from "../../domain/Interval.js";
import FrameController from "../core/FrameController.js";

export default class HeroNameController extends FrameController {
  static #STRETCH = new Interval(125, 62);
  static #SCROLL_SHARE = 0.8;

  #viewport;
  #name;
  #stretch = HeroNameController.#STRETCH.start;

  constructor({ frameLoop, viewport }) {
    super(frameLoop, viewport.reducedMotion);
    this.#viewport = viewport;
  }

  onAttach() {
    this.#name = this.part("name");
    super.onAttach();
  }

  update() {
    const scroll = new Interval(0, this.element.offsetHeight * HeroNameController.#SCROLL_SHARE);
    const stretch = HeroNameController.#STRETCH.valueAt(scroll.shareOf(this.#viewport.scrollY));
    const rounded = Math.round(stretch * 2) / 2;
    if (rounded === this.#stretch) return;
    this.#stretch = rounded;
    this.#name.style.fontStretch = `${rounded}%`;
  }

  reset() {
    this.#stretch = HeroNameController.#STRETCH.start;
    this.#name.style.fontStretch = "";
  }
}
