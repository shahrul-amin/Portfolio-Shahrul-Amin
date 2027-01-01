/** Shows the letter next to the form, once the travelling object has turned into it. It folds into a plane while the message is sent, flies off when it has been sent, and opens again if sending fails. */
import { DirectionalLight, Euler, HemisphereLight, Quaternion, Vector3 } from "three";
import Ease from "../../three/Ease.js";
import Stage from "../../three/Stage.js";
import Flight from "./Flight.js";
import FoldedSheet from "./FoldedSheet.js";
import Letter from "./Letter.js";

export default class LetterScene {
  static #FOV = 30;
  static #FOLDED = 0.985;
  static #READY_TO_FLY = new Vector3(-0.75, 0.5, 0.25);

  #stage;
  #letter = new Letter();
  #fold = new Ease(0, 260);
  #arrival = new Ease(1, 300);
  #presence = new Ease(0, 110);
  #lookX = new Ease(0, 200);
  #lookY = new Ease(0, 200);
  #flight = null;
  #status = "idle";
  #isDelivered = true;
  #age = 0;

  constructor(host) {
    this.#stage = new Stage(host, { fov: LetterScene.#FOV });
    const sun = new DirectionalLight("#ffffff", 1.7);
    sun.position.set(-0.4, 0.7, 1);
    this.#stage.scene.add(this.#letter.model, sun, new HemisphereLight("#ffffff", "#b9c6ff", 1.9));
  }

  get canvas() {
    return this.#stage.canvas;
  }

  update(elapsed, { status, text, look, spot, isHere }) {
    this.#age += elapsed;
    this.#stage.fit();
    this.#stage.matchPixels(spot.centerX, spot.centerY);
    this.#follow(status);

    const size = Math.min(spot.width / 2.5, spot.height / (FoldedSheet.HEIGHT * 1.12));
    const home = new Vector3(spot.centerX, -spot.centerY, 0);
    this.#letter.fold(this.#fold.update(elapsed));

    if (this.#isDelivered && !this.#flight) this.#letter.write(text);
    if (!this.#isDelivered && this.#fold.value > LetterScene.#FOLDED) {
      this.#isDelivered = true;
      this.#flight = new Flight(home, size);
    }

    if (this.#flight) this.#fly(elapsed);
    else this.#rest(elapsed, home, size, look);

    if (isHere) this.#presence.jump(1);
    else this.#presence.goal = 0;
    this.#letter.model.scale.setScalar(Math.max(size * this.#presence.update(elapsed), 1e-4));
    this.#stage.render();
  }

  dispose() {
    this.#stage.dispose();
  }

  #follow(status) {
    if (status === this.#status) return;
    this.#status = status;
    if (status === "sent") this.#isDelivered = false;
    this.#fold.goal = status === "sending" || status === "sent" ? 1 : 0;
  }

  #fly(elapsed) {
    const { model } = this.#letter;
    this.#flight.update(elapsed);
    model.position.copy(this.#flight.position);
    model.quaternion.slerp(this.#flight.rotation, 1 - Math.exp(-elapsed / 130));
    if (!this.#flight.isOver) return;

    this.#flight = null;
    this.#fold.jump(0);
    this.#arrival.value = 0;
  }

  #rest(elapsed, home, size, look) {
    this.#lookX.goal = look.x;
    this.#lookY.goal = look.y;
    const arrival = this.#arrival.update(elapsed);
    const seconds = this.#age / 1000;
    const open = new Quaternion().setFromEuler(new Euler(
      -0.1 + this.#lookY.update(elapsed) * 0.25 + Math.sin(seconds * 0.9) * 0.05,
      -0.34 + this.#lookX.update(elapsed) * 0.4 + Math.sin(seconds * 0.7) * 0.09,
      -0.07 + Math.sin(seconds * 0.5) * 0.025,
    ));

    const { model } = this.#letter;
    model.quaternion.slerpQuaternions(open, Flight.pointNose(LetterScene.#READY_TO_FLY), this.#fold.value);
    model.position.copy(home);
    model.position.x += (1 - arrival) * size * 4;
    model.position.y += Math.sin(seconds * 1.1) * size * 0.05;
  }
}
