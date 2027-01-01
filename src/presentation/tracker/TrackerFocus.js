/** Lets other parts of the page point the tracker box at an element. */
export default class TrackerFocus {
  #pointed = null;

  get pointed() {
    return this.#pointed;
  }

  pointAt(element) {
    this.#pointed = element;
  }

  release() {
    this.#pointed = null;
  }
}
