/** Feeds the 3D portrait: the mouse position, and how far the hero has scrolled away. */
import SceneController from "../../three/SceneController.js";

export default class PortraitController extends SceneController {
  #hero;
  #pointer = null;

  onAttach() {
    this.#hero = this.element.closest("section");
    this.listen(this.#hero, "pointermove", this.#point);
    this.listen(this.#hero, "pointerleave", this.#release);
    super.onAttach();
  }

  async createScene() {
    const portrait = this.#hero.querySelector('[data-part="portrait"]');
    const [{ default: PortraitScene }] = await Promise.all([import("./PortraitScene.js"), portrait.decode()]);
    return new PortraitScene({ host: this.element, portrait });
  }

  updateScene(scene, elapsed) {
    scene.update(elapsed, {
      pointer: this.#measurePointer(),
      scrollShare: this.#measureScroll(),
    });
  }

  #measureScroll() {
    const { height } = this.viewport;
    return (height - this.#hero.getBoundingClientRect().bottom) / height;
  }

  #measurePointer() {
    if (!this.#pointer) return null;
    const { left, top } = this.element.getBoundingClientRect();
    return { x: this.#pointer.x - left, y: this.#pointer.y - top };
  }

  #point = (event) => {
    if (event.pointerType === "mouse") this.#pointer = { x: event.clientX, y: event.clientY };
  };

  #release = () => {
    this.#pointer = null;
  };
}
