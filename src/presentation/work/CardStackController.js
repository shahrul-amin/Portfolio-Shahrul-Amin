/** Shrinks and dims each project card by how much of it is covered, and brings a covered card back when it gets keyboard focus. */
import Interval from "../../domain/Interval.js";
import FrameController from "../core/FrameController.js";

export default class CardStackController extends FrameController {
  static #SHRINK = 0.04;
  static #DIM = 0.4;
  static #MAX_DIM = 0.6;
  static #COVERED_ENOUGH = 0.1;
  static #STICKY_GAP = 20;

  #scroller;
  #viewport;

  constructor({ frameLoop, scroller, viewport }) {
    super(frameLoop, viewport.unstacked);
    this.#scroller = scroller;
    this.#viewport = viewport;
  }

  get #items() {
    return [...this.element.children];
  }

  onAttach() {
    this.listen(this.element, "focusin", this.#reveal);
    super.onAttach();
  }

  update() {
    const items = this.#items;
    const rects = items.map((item) => item.getBoundingClientRect());
    let covered = 0;

    for (let index = items.length - 1; index >= 0; index -= 1) {
      const next = rects[index + 1];
      if (next) covered += Interval.UNIT.clamp((rects[index].bottom - next.top) / rects[index].height);
      this.#cover(items[index].firstElementChild, covered);
    }
  }

  reset() {
    this.#items.forEach((item) => this.#cover(item.firstElementChild, 0));
  }

  #cover(card, covered) {
    const value = covered.toFixed(3);
    if (card.dataset.covered === value) return;
    card.dataset.covered = value;
    card.style.transform = covered ? `scale(${1 - CardStackController.#SHRINK * covered})` : "";
    card.lastElementChild.style.opacity = Math.min(CardStackController.#MAX_DIM, CardStackController.#DIM * covered);
  }

  #reveal = (event) => {
    const card = event.target.closest("[data-covered]");
    const isCovered = Number(card?.dataset.covered) > CardStackController.#COVERED_ENOUGH;
    if (!isCovered || !event.target.matches(":focus-visible")) return;

    const index = this.#items.indexOf(card.parentElement);
    const pitch = card.offsetHeight + parseFloat(getComputedStyle(this.element).rowGap);
    const listTop = this.element.getBoundingClientRect().top + this.#viewport.scrollY;
    this.#scroller.scrollTo(listTop + index * pitch - this.#viewport.headerHeight - CardStackController.#STICKY_GAP);
  };
}
