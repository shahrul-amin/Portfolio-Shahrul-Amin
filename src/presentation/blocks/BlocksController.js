/** Runs the blocks: reads from the page where they are now, and follows the mouse. */
import SceneController from "../three/SceneController.js";

export default class BlocksController extends SceneController {
  #journey = null;
  #pointer = null;

  onAttach() {
    this.listen(window, "pointermove", this.#point);
    super.onAttach();
  }

  async createScene() {
    const [{ default: BlocksScene }, { default: Journey }] = await Promise.all([
      import("./BlocksScene.js"),
      import("./Journey.js"),
      document.querySelector("[data-picture=portrait]")?.decode(),
    ]);
    this.#journey = new Journey(this.viewport);
    return new BlocksScene(this.element);
  }

  updateScene(scene, elapsed) {
    const step = this.#journey.find();
    scene.update(elapsed, { ...step, pointer: this.#pointer, cover: this.#measureCover(step) });
  }

  reset() {
    super.reset();
    this.#journey?.release();
    this.#journey = null;
  }

  #measureCover({ from, to }) {
    const [lower, upper] = [to, from].map(({ element }) => element.closest(".card"));
    return lower && upper && !this.viewport.unstacked.matches ? lower.getBoundingClientRect().top : Infinity;
  }

  #point = (event) => {
    if (event.pointerType === "mouse") this.#pointer = { x: event.clientX, y: event.clientY };
  };
}
