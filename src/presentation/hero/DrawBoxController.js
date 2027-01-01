/** Lets a mouse user draw a box in the hero, then shows how well it matches what is really there. */
import Store from "../../application/Store.js";
import Box from "../../domain/Box.js";
import Detection from "../../domain/Detection.js";
import Interval from "../../domain/Interval.js";
import { PORTRAIT_REGIONS } from "../../content/portrait.js";
import Controller from "../core/Controller.js";

export default class DrawBoxController extends Controller {
  static #CLEAR_MS = 4500;
  static #MIN_SIZE = 12;

  message = new Store("");

  #trackerFocus;
  #stage;
  #start;
  #box;
  #clearTimer;

  constructor({ trackerFocus }) {
    super();
    this.#trackerFocus = trackerFocus;
  }

  onAttach() {
    this.#stage = this.element.closest("section");
    this.#stage.classList.add("is-drawable");
    this.listen(this.#stage, "pointerdown", this.#begin);

    this.onCleanup(() => {
      this.#stage.classList.remove("is-drawable");
      this.#cancel();
    });
  }

  #begin = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("a, button")) return;
    event.preventDefault();
    this.#clear();
    this.#start = { x: event.clientX, y: event.clientY };
    this.#box = null;
    this.#stage.classList.add("is-drawing");
    window.addEventListener("pointermove", this.#draw);
    window.addEventListener("pointerup", this.#finish);
    window.addEventListener("pointercancel", this.#cancel);
  };

  #draw = (event) => {
    const limit = this.#stage.getBoundingClientRect();
    this.#box = Box.fromCorners(this.#start, {
      x: new Interval(limit.left, limit.right).clamp(event.clientX),
      y: new Interval(limit.top, limit.bottom).clamp(event.clientY),
    });
    if (this.#box.longSide < DrawBoxController.#MIN_SIZE) return;
    this.#trackerFocus.hide();
    this.#place("drawn", this.#box);
  };

  #finish = () => {
    this.#stopDrawing();
    if (!this.#box || this.#box.shortSide < DrawBoxController.#MIN_SIZE) {
      this.#clear();
      return;
    }

    const detection = Detection.best(this.#box, this.#measureRegions());
    if (detection.isClose) this.#place("truth", detection.region.box);
    this.message.set(detection.message);
    this.#clearTimer = setTimeout(this.#clear, DrawBoxController.#CLEAR_MS);
  };

  #cancel = () => {
    this.#stopDrawing();
    this.#clear();
  };

  #clear = () => {
    clearTimeout(this.#clearTimer);
    this.part("drawn").style.display = "none";
    this.part("truth").style.display = "none";
    this.#trackerFocus.show();
    this.message.set("");
  };

  #stopDrawing() {
    window.removeEventListener("pointermove", this.#draw);
    window.removeEventListener("pointerup", this.#finish);
    window.removeEventListener("pointercancel", this.#cancel);
    this.#stage.classList.remove("is-drawing");
  }

  #measureRegions() {
    const find = (name) => this.#stage.querySelector(`[data-part="${name}"]`);
    const portrait = Box.fromRect(find("portrait").getBoundingClientRect());
    const nameText = document.createRange();
    nameText.selectNodeContents(find("name"));

    return [
      ...PORTRAIT_REGIONS.map(({ name, area }) => ({ name, box: portrait.crop(area) })),
      { name: "my name", box: Box.fromRect(nameText.getBoundingClientRect()) },
      { name: "the button", box: Box.fromRect(find("button").getBoundingClientRect()) },
    ];
  }

  #place(part, box) {
    const origin = this.#stage.getBoundingClientRect();
    Object.assign(this.part(part).style, {
      display: "block",
      transform: `translate(${box.x - origin.left}px, ${box.y - origin.top}px)`,
      width: `${box.width}px`,
      height: `${box.height}px`,
    });
  }
}
