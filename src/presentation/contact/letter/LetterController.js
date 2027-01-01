/** Feeds the 3D letter: what is typed in the form, whether it is being sent, the mouse position and the place for the letter. */
import Box from "../../../domain/Box.js";
import SceneController from "../../three/SceneController.js";

export default class LetterController extends SceneController {
  #section;
  #form;
  #contactForm;
  #isLetterHere;
  #text = { name: "", message: "" };
  #look = { x: 0, y: 0 };

  constructor(services) {
    super(services);
    this.#contactForm = services.contactForm;
    this.#isLetterHere = services.isLetterHere;
  }

  onAttach() {
    this.#section = this.element.closest("section");
    this.#form = this.#section.querySelector("form");
    this.listen(this.#form, "input", this.#read);
    this.listen(this.#form, "reset", this.#clear);
    this.listen(this.#section, "pointermove", this.#point);
    super.onAttach();
  }

  async createScene() {
    const [{ default: LetterScene }] = await Promise.all([import("./LetterScene.js"), document.fonts.ready]);
    this.#read();
    return new LetterScene(this.element);
  }

  updateScene(scene, elapsed) {
    scene.update(elapsed, {
      status: this.#contactForm.getSnapshot(),
      text: this.#text,
      look: this.#look,
      spot: this.#measureSpot(),
      isHere: this.#isLetterHere.getSnapshot(),
    });
  }

  #measureSpot() {
    const { left, top } = this.element.getBoundingClientRect();
    const spot = this.#section.querySelector('[data-part="letter-spot"]').getBoundingClientRect();
    return new Box(spot.left - left, spot.top - top, spot.width, spot.height);
  }

  #read = () => {
    const fields = new FormData(this.#form);
    this.#text = { name: fields.get("name"), message: fields.get("message") };
  };

  #clear = () => {
    this.#text = { name: "", message: "" };
  };

  #point = (event) => {
    if (event.pointerType !== "mouse") return;
    this.#look = {
      x: (event.clientX / this.viewport.width) * 2 - 1,
      y: (event.clientY / this.viewport.height) * 2 - 1,
    };
  };
}
