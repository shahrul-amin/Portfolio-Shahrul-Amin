/** Loads a 3D scene when its place on the page comes near, and runs it only while it is visible. Without WebGL, on a slow device or with reduced motion, `isReady` is false and the flat version is shown. */
import Store from "../../application/Store.js";
import FrameController from "../core/FrameController.js";

export default class SceneController extends FrameController {
  static #NEAR = "75% 0px";
  static #VISIBLE = "0px";
  static #SLOW_FRAME_MS = 45;
  static #PAUSE_MS = 1000;
  static #PATIENCE_MS = 2000;
  static #isDeviceSlow = false;

  isReady = new Store(false);

  #scene = null;
  #request = null;
  #hasFailed = false;
  #slowMs = 0;
  #lastFrame = 0;
  #isNear = false;
  #isVisible = false;

  constructor({ frameLoop, viewport }) {
    super(frameLoop, viewport.reducedMotion);
    this.viewport = viewport;
  }

  onAttach() {
    this.#watch(SceneController.#NEAR, (isNear) => { this.#isNear = isNear; });
    this.#watch(SceneController.#VISIBLE, (isVisible) => { this.#isVisible = isVisible; });
    super.onAttach();
  }

  get isBuilding() {
    return this.element.dataset.built === "false";
  }

  async createScene() {
    throw new Error(`${this.constructor.name} must implement createScene`);
  }

  updateScene(scene, elapsed) {
    scene.update(elapsed);
  }

  update(elapsed, now) {
    if (SceneController.#isDeviceSlow) {
      this.#giveUp("this device draws it too slowly");
    } else if (this.#scene) {
      if (!this.#isVisible) return;
      this.updateScene(this.#scene, elapsed);
      this.#checkSpeed(now);
    } else if (this.#isNear && !this.#request && !this.#hasFailed) {
      this.#load();
    }
  }

  reset() {
    this.#request = null;
    this.#scene?.dispose();
    this.#scene = null;
    this.isReady.set(false);
  }

  async #load() {
    const request = Symbol("request");
    this.#request = request;

    try {
      const scene = await this.createScene();
      if (this.#request !== request) {
        scene.dispose();
        return;
      }
      this.#scene = scene;
      scene.canvas.addEventListener("webglcontextlost", () => this.#giveUp("the graphics context was lost"));
      this.updateScene(scene, 0);
      this.isReady.set(true);
    } catch (error) {
      if (this.#request === request) this.#giveUp(error.message);
    }
  }

  #checkSpeed(now) {
    const frame = now - this.#lastFrame;
    this.#lastFrame = now;
    if (frame > SceneController.#PAUSE_MS) return;

    const isSlow = frame > SceneController.#SLOW_FRAME_MS;
    this.#slowMs = Math.max(0, this.#slowMs + (isSlow ? frame : -frame));
    SceneController.#isDeviceSlow = this.#slowMs > SceneController.#PATIENCE_MS;
  }

  #giveUp(reason) {
    if (!this.#request) return;
    console.warn(`Showing the flat version instead of 3D: ${reason}`);
    this.#hasFailed = true;
    this.reset();
  }

  #watch(rootMargin, onChange) {
    const observer = new IntersectionObserver((entries) => onChange(entries.at(-1).isIntersecting), { rootMargin });
    observer.observe(this.element);
    this.onCleanup(() => observer.disconnect());
  }
}
