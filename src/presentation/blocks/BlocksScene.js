/** Draws the blocks over the page, between the station they leave and the one they go to. At rest on a picture it draws nothing, because the real picture is shown. */
import Stage from "../three/Stage.js";
import BlockMesh from "./BlockMesh.js";

export default class BlocksScene {
  static #FOV = 30;
  static #SPREAD = { near: 0.16, far: 0.06 };
  static #SETTLING_FRAMES = 3;

  #host;
  #stage;
  #blocks = new BlockMesh();
  #goal = null;
  #isResting = true;
  #settlingFrames = 0;

  constructor(host) {
    this.#host = host;
    this.#stage = new Stage(host, { fov: BlocksScene.#FOV });
    this.#stage.scene.add(this.#blocks.mesh);
  }

  get canvas() {
    return this.#stage.canvas;
  }

  update(elapsed, { from, to, share, isFar, cover, pointer }) {
    this.#stage.fit();
    this.#connect(from, to, share);
    [from, to].forEach((station) => station.update(elapsed, { pointer }));
    const isNeeded = !this.#isComplete(from, to, share);
    this.#show(isNeeded, from, share);
    if (!isNeeded) return;

    const [a, b] = [from.subject, to.subject];
    const center = a.approach(b, share);
    this.#stage.matchPixels(center.centerX, center.centerY, this.#host.offsetLeft);
    const spread = Math.min(a.width, b.width) * BlocksScene.#SPREAD[isFar ? "far" : "near"];
    this.#blocks.set({ from, to, share, isFar, cover, spread });
    this.#stage.render();
  }

  dispose() {
    this.#stage.dispose();
  }

  #connect(from, to, share) {
    const isResting = share === 0 || share === 1;
    const isStarting = to !== this.#goal || (this.#isResting && !isResting);
    this.#settlingFrames = isStarting ? BlocksScene.#SETTLING_FRAMES : this.#settlingFrames - 1;
    this.#blocks.connect(from, to, this.#settlingFrames > 0);
    this.#goal = to;
    this.#isResting = isResting;
  }

  #isComplete(from, to, share) {
    if (share === 0) return from.isPicture && (from.motion?.isStill ?? true);
    return share === 1 && to.isPicture;
  }

  #show(isNeeded, from, share) {
    this.canvas.style.visibility = isNeeded ? "visible" : "hidden";
    if (isNeeded && share === 0) from.show(false);
  }
}
