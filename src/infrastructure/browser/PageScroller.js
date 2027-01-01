/** Scrolls the page smoothly with Lenis, or at once when the visitor asks for less motion. */
import Lenis from "lenis";

export default class PageScroller {
  static #DURATION_S = 1.1;

  #lenis = null;
  #removeFrame;
  #frameLoop;
  #reducedMotion;

  constructor({ frameLoop, viewport }) {
    this.#frameLoop = frameLoop;
    this.#reducedMotion = viewport.reducedMotion;
  }

  start() {
    this.#sync();
    this.#reducedMotion.subscribe(this.#sync);
  }

  pause() {
    this.#lenis?.stop();
  }

  resume() {
    this.#lenis?.start();
  }

  scrollTo(y) {
    if (this.#lenis) this.#lenis.scrollTo(y, { duration: PageScroller.#DURATION_S });
    else window.scrollTo(0, y);
  }

  #sync = () => {
    if (this.#reducedMotion.matches) this.#stopSmoothing();
    else this.#startSmoothing();
  };

  #startSmoothing() {
    if (this.#lenis) return;
    this.#lenis = new Lenis({ autoRaf: false });
    this.#removeFrame = this.#frameLoop.add((elapsed, now) => this.#lenis.raf(now), { first: true });
  }

  #stopSmoothing() {
    if (!this.#lenis) return;
    this.#removeFrame();
    this.#lenis.destroy();
    this.#lenis = null;
  }
}
