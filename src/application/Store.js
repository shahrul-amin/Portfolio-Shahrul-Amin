/** A value that tells its subscribers when it changes. React reads it through the useStore hook. */
export default class Store {
  #value;
  #listeners = new Set();

  constructor(value) {
    this.#value = value;
  }

  subscribe = (listener) => {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  };

  getSnapshot = () => this.#value;

  set(value) {
    if (Object.is(value, this.#value)) return;
    this.#value = value;
    this.#listeners.forEach((listener) => listener());
  }
}
