/** Starts with built-in content and replaces it when the repository answers. It retries once, then keeps the built-in content. */
import Store from "./Store.js";

export default class ContentStore extends Store {
  static #RETRY_DELAY_MS = 1000;

  #repository;

  constructor({ repository, fallback }) {
    super(fallback);
    this.#repository = repository;
  }

  async load() {
    try {
      await this.#refresh();
    } catch {
      await new Promise((resolve) => setTimeout(resolve, ContentStore.#RETRY_DELAY_MS));
      await this.#refresh().catch((error) => console.error("Using the built-in copy, the API failed:", error));
    }
  }

  async #refresh() {
    const items = await this.#repository.getAll();
    if (items.length) this.set(items);
  }
}
