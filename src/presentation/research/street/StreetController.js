/** Runs the 3D street, which waits while the blocks are building it: the scroll position and the mouse move the camera, and each box is placed where its object appears on screen. */
import Interval from "../../../domain/Interval.js";
import SceneController from "../../three/SceneController.js";

export default class StreetController extends SceneController {
  #section;
  #boxes;
  #look = 0;

  onAttach() {
    this.#section = this.element.closest("section");
    this.#boxes = [...this.element.querySelectorAll("[data-actor]")];
    this.listen(this.#section, "pointermove", this.#point);
    super.onAttach();
  }

  async createScene() {
    const { default: StreetScene } = await import("./StreetScene.js");
    return new StreetScene(this.part("stage"));
  }

  updateScene(scene, elapsed) {
    scene.update(elapsed, { height: this.#measureProgress(), look: this.#look, isPaused: this.isBuilding });
    scene.measureActors().forEach((box, index) => this.#place(this.#boxes[index], box));
  }

  #measureProgress() {
    const isUnpinned = this.viewport.unpinned.matches;
    const { top, height } = (isUnpinned ? this.element : this.#section).getBoundingClientRect();
    const path = isUnpinned
      ? new Interval(this.viewport.height - height, 0)
      : new Interval(0, this.viewport.height - height);
    return path.shareOf(top);
  }

  #place(element, { x, y, width, height }) {
    Object.assign(element.style, {
      transform: `translate(${x}px, ${y}px)`,
      width: `${width}px`,
      height: `${height}px`,
    });
  }

  #point = (event) => {
    if (event.pointerType === "mouse" && !this.isBuilding) this.#look = (event.clientX / this.viewport.width) * 2 - 1;
  };
}
