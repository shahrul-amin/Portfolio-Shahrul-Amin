/** A CSS media query with the same interface as a Store, so React and the controllers can follow it. */
export default class MediaQuery {
  #media;

  constructor(query) {
    this.#media = window.matchMedia(query);
  }

  get matches() {
    return this.#media.matches;
  }

  subscribe = (listener) => {
    this.#media.addEventListener("change", listener);
    return () => this.#media.removeEventListener("change", listener);
  };

  getSnapshot = () => this.#media.matches;
}
