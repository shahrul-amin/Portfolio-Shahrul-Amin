/** Copies text and holds the result for a moment: idle, copied or failed. */
import Store from "./Store.js";

export default class ClipboardStore extends Store {
  static #RESET_MS = 2500;

  #clipboard;
  #timer;

  constructor(clipboard) {
    super("idle");
    this.#clipboard = clipboard;
  }

  async copy(text) {
    clearTimeout(this.#timer);

    try {
      await this.#clipboard.writeText(text);
      this.set("copied");
    } catch {
      this.set("failed");
    }

    this.#timer = setTimeout(() => this.set("idle"), ClipboardStore.#RESET_MS);
  }
}
