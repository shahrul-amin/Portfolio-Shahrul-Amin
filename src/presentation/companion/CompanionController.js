/** Runs the travelling object. In the Contact section it turns into the 3D letter, so it hides once the letter takes over. */
import SceneController from "../three/SceneController.js";
import SpotFinder from "./SpotFinder.js";

export default class CompanionController extends SceneController {
  static #LAST_FORM = "letter";

  #isLetterHere;
  #finder;
  #pointer = null;

  constructor(services) {
    super(services);
    this.#isLetterHere = services.isLetterHere;
  }

  onAttach() {
    this.#finder = new SpotFinder(this.viewport, this.part("dock"));
    this.listen(window, "pointermove", this.#point);
    super.onAttach();
  }

  async createScene() {
    const { default: CompanionScene } = await import("./CompanionScene.js");
    return new CompanionScene(this.element);
  }

  updateScene(scene, elapsed) {
    const { form, box, isInView } = this.#finder.find();
    const isLast = form === CompanionController.#LAST_FORM;
    const hasArrived = isLast && isInView && scene.hasSettledAs(form);
    this.#isLetterHere.set(isLast && (hasArrived || this.#isLetterHere.getSnapshot()));
    scene.update(elapsed, { form, box, pointer: this.#pointer, isHidden: this.#isLetterHere.getSnapshot() });
  }

  reset() {
    super.reset();
    this.#isLetterHere.set(true);
  }

  #point = (event) => {
    if (event.pointerType === "mouse") this.#pointer = { x: event.clientX, y: event.clientY };
  };
}
