/** One animation frame loop for the whole page. It stops when nothing uses it. */
export default class FrameLoop {
  static #LONGEST_FRAME_MS = 64;

  #callbacks = [];
  #frame = 0;
  #last = 0;

  add(callback, { first = false } = {}) {
    if (first) this.#callbacks.unshift(callback);
    else this.#callbacks.push(callback);

    if (!this.#frame) {
      this.#last = performance.now();
      this.#frame = requestAnimationFrame(this.#tick);
    }

    return () => {
      this.#callbacks = this.#callbacks.filter((other) => other !== callback);
    };
  }

  #tick = (now) => {
    const elapsed = Math.min(now - this.#last, FrameLoop.#LONGEST_FRAME_MS);
    this.#last = now;
    this.#callbacks.forEach((callback) => callback(elapsed, now));
    this.#frame = this.#callbacks.length ? requestAnimationFrame(this.#tick) : 0;
  };
}
