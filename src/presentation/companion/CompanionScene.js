/** The travelling object: it flies to the place it is given, takes the form of that place, and turns to the mouse. */
import { DirectionalLight, Euler, HemisphereLight, Quaternion, Vector3 } from "three";
import Interval from "../../domain/Interval.js";
import Ease from "../three/Ease.js";
import Follower from "../three/Follower.js";
import Stage from "../three/Stage.js";
import FormLibrary from "./forms/FormLibrary.js";
import Swarm from "./Swarm.js";

export default class CompanionScene {
  static #FOV = 30;
  static #PACE = 11;
  static #TAIL_PACE = 4.5;
  static #SETTLED_PX = 16;
  static #SETTLED_MS = 750;
  static #LEAN = new Interval(-0.6, 0.6);
  static #LEAN_PER_SPEED = 0.0005;

  #stage;
  #swarm;
  #library = new FormLibrary();
  #form = null;
  #formAge = 0;
  #age = 0;
  #center = new Follower();
  #tail = new Follower();
  #goal = new Vector3();
  #size = new Ease(0, 190);
  #presence = new Ease(1, 150);
  #lookX = new Ease(0, 150);
  #lookY = new Ease(0, 150);

  constructor(host) {
    this.#stage = new Stage(host, { fov: CompanionScene.#FOV });
    this.#swarm = new Swarm(this.#library.largest);
    const sun = new DirectionalLight("#ffffff", 2);
    sun.position.set(-0.5, 0.9, 1);
    this.#stage.scene.add(this.#swarm.mesh, sun, new HemisphereLight("#ffffff", "#8fa4ff", 1.7));
  }

  get canvas() {
    return this.#stage.canvas;
  }

  hasSettledAs(form) {
    const isThere = this.#center.position.distanceTo(this.#goal) < CompanionScene.#SETTLED_PX;
    return this.#form?.name === form && isThere && this.#formAge > CompanionScene.#SETTLED_MS;
  }

  update(elapsed, { form, box, pointer, isHidden }) {
    const seconds = elapsed / 1000;
    this.#stage.fit();
    this.#age += seconds;
    this.#formAge += elapsed;
    this.#moveTo(box);
    this.#takeForm(form);

    this.#center.update(this.#goal, CompanionScene.#PACE, seconds);
    this.#tail.update(this.#goal, CompanionScene.#TAIL_PACE, seconds);
    this.#presence.goal = isHidden ? 0 : 1;
    const size = this.#size.update(elapsed);
    const { position } = this.#center;

    this.#swarm.update(seconds, {
      center: this.#bob(position, size),
      tail: this.#tail.position.clone().sub(position),
      rotation: this.#turn(elapsed, pointer),
      size,
      presence: this.#presence.update(elapsed),
    });
    this.#stage.matchPixels(position.x, -position.y);
    this.#stage.render();
  }

  dispose() {
    this.#stage.dispose();
  }

  #moveTo(box) {
    this.#goal.set(box.centerX, -box.centerY, 0);
    this.#size.goal = Math.min(box.width, box.height);
    if (this.#form) return;
    this.#center.jump(this.#goal);
    this.#tail.jump(this.#goal);
    this.#size.jump(this.#size.goal);
  }

  #takeForm(name) {
    if (this.#form?.name === name) return;
    const isFirst = !this.#form;
    this.#form = this.#library.get(name);
    this.#formAge = 0;
    this.#swarm.take(this.#form);
    if (isFirst) this.#swarm.jump();
  }

  #bob(position, size) {
    return position.clone().setY(position.y + Math.sin(this.#age * 1.6) * size * 0.035);
  }

  #turn(elapsed, pointer) {
    const { pose: [x, y, z], look, sway } = this.#form;
    const { position, velocity } = this.#center;
    this.#lookX.goal = pointer ? Math.atan2(pointer.x - position.x, 420) : Math.sin(this.#age * 0.7) * 0.5;
    this.#lookY.goal = pointer ? Math.atan2(pointer.y + position.y, 420) : Math.sin(this.#age * 0.45) * 0.25;
    const lean = CompanionScene.#LEAN;
    const perSpeed = CompanionScene.#LEAN_PER_SPEED;

    return new Quaternion().setFromEuler(new Euler(
      x + this.#lookY.update(elapsed) * look * 0.8 + lean.clamp(-velocity.y * perSpeed),
      y + this.#lookX.update(elapsed) * look * 0.8 + Math.sin(this.#age * 0.8) * sway,
      z + lean.clamp(-velocity.x * perSpeed),
      "YXZ",
    ));
  }
}
