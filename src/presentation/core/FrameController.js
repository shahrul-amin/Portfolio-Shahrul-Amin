/** A controller that runs `update` on every frame, and goes back to rest with `reset` while its media query matches. */
import Controller from "./Controller.js";

export default class FrameController extends Controller {
  #frameLoop;
  #restQuery;
  #removeFrame = null;

  constructor(frameLoop, restQuery) {
    super();
    this.#frameLoop = frameLoop;
    this.#restQuery = restQuery;
  }

  onAttach() {
    this.#sync();
    if (this.#restQuery) this.onCleanup(this.#restQuery.subscribe(this.#sync));
    this.onCleanup(() => this.#stop());
  }

  update() {
    throw new Error(`${this.constructor.name} must implement update`);
  }

  reset() {}

  #sync = () => {
    if (this.#restQuery?.matches) this.#stop();
    else this.#start();
  };

  #start() {
    this.#removeFrame ??= this.#frameLoop.add((elapsed, now) => this.update(elapsed, now));
  }

  #stop() {
    if (!this.#removeFrame) return;
    this.#removeFrame();
    this.#removeFrame = null;
    this.reset();
  }
}
