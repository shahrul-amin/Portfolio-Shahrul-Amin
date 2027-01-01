/** Lets other parts of the page point the tracker box at an element, or hide it. */
export default class TrackerFocus {
  #pointed = null;
  #isHidden = false;

  get pointed() {
    return this.#pointed;
  }

  get isHidden() {
    return this.#isHidden;
  }

  pointAt(element) {
    this.#pointed = element;
  }

  release() {
    this.#pointed = null;
  }

  hide() {
    this.#isHidden = true;
  }

  show() {
    this.#isHidden = false;
  }
}
