/** The 3D portrait. One wave runs through it at the start, the blocks near the pointer come loose, and everything breaks apart as the page scrolls. */
import Box from "../../../domain/Box.js";
import Interval from "../../../domain/Interval.js";
import Ease from "../../three/Ease.js";
import Stage from "../../three/Stage.js";
import PortraitBlocks from "./PortraitBlocks.js";

export default class PortraitScene {
  static #FOV = 30;
  static #WAVE_MS = 1900;
  static #WAVE_DELAY_MS = 500;
  static #TURN = 0.24;
  static #NOD = 0.12;
  static #SCROLL = new Interval(0.06, 0.92);
  static #STILL = 0.004;

  #stage;
  #portrait;
  #blocks;
  #age = -PortraitScene.#WAVE_DELAY_MS;
  #hover = new Ease(0, 190);
  #pointerX = new Ease(0, 110);
  #pointerY = new Ease(0, 110);

  constructor({ host, portrait }) {
    this.#portrait = portrait;
    this.#blocks = new PortraitBlocks(portrait);
    this.#stage = new Stage(host, { fov: PortraitScene.#FOV });
    this.#stage.scene.add(this.#blocks.mesh);
  }

  get canvas() {
    return this.#stage.canvas;
  }

  update(elapsed, { pointer, scrollShare }) {
    this.#stage.fit();
    const box = this.#measurePortrait();
    const scroll = PortraitScene.#SCROLL.shareOf(scrollShare);
    this.#age += elapsed;
    this.#followPointer(pointer, box);

    const hover = this.#hover.update(elapsed);
    const turnX = (this.#pointerX.update(elapsed) / box.width - 0.5) * PortraitScene.#TURN * hover;
    const turnY = (this.#pointerY.update(elapsed) / box.height - 0.5) * PortraitScene.#NOD * hover;
    const wave = Interval.UNIT.clamp(this.#age / PortraitScene.#WAVE_MS);
    const isStill = Math.max(hover, scroll) < PortraitScene.#STILL && (wave === 0 || wave === 1);

    this.#show(!isStill);
    if (isStill) return;
    this.#stage.matchPixels(box.centerX, box.centerY);
    this.#blocks.place(box);
    this.#blocks.set({
      uPointer: [this.#pointerX.value, this.#pointerY.value],
      uTilt: [turnX, turnY],
      uHover: hover,
      uWave: wave,
      uScroll: scroll,
    });
    this.#stage.render();
  }

  dispose() {
    this.#show(false);
    this.#stage.dispose();
  }

  #followPointer(pointer, box) {
    const isOver = pointer && pointer.x > box.x && pointer.x < box.right && pointer.y > box.y && pointer.y < box.bottom;
    this.#hover.goal = isOver ? 1 : 0;
    if (!isOver) return;

    const x = pointer.x - box.x;
    const y = pointer.y - box.y;
    if (this.#hover.value < PortraitScene.#STILL) {
      this.#pointerX.jump(x);
      this.#pointerY.jump(y);
    }
    this.#pointerX.goal = x;
    this.#pointerY.goal = y;
  }

  #measurePortrait() {
    const canvas = this.canvas.getBoundingClientRect();
    const { left, top, width, height } = this.#portrait.getBoundingClientRect();
    return new Box(left - canvas.left, top - canvas.top, width, height);
  }

  #show(isInBlocks) {
    this.canvas.style.visibility = isInBlocks ? "visible" : "hidden";
    this.#portrait.style.opacity = isInBlocks ? 0 : "";
  }
}
