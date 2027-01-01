/** A place on the page where the blocks build something. Subclasses say where every block goes and what it looks like. Building follows the scroll position, never starts before the first scroll, and is always done by the end of the page. */
import { Matrix4, Vector3 } from "three";
import Box from "../../../domain/Box.js";
import Interval from "../../../domain/Interval.js";

export default class Station {
  static #ARRIVAL = "1.25 0.7";
  static #END_MARGIN = 0.1;

  matrix = new Matrix4();
  turn = new Matrix4();
  block = new Vector3();
  grid = [0, 0];
  map = null;
  shade = 0;

  #mark;
  #arrival;

  constructor(element) {
    this.element = element;
    this.place = document.getElementById(element.dataset.place) ?? element;
    this.#mark = document.getElementById(element.dataset.mark) ?? element;
    this.#arrival = new Interval(...(element.dataset.arrive ?? Station.#ARRIVAL).split(" ").map(Number));
  }

  get isPicture() {
    return this.grid[0] > 0;
  }

  get isOnPage() {
    return this.place.getClientRects().length > 0;
  }

  get box() {
    return Box.fromRect(this.place.getBoundingClientRect());
  }

  get subject() {
    return this.box;
  }

  measureArrival({ height, scrollY, scrollEnd }) {
    const { top, height: size } = this.#mark.getBoundingClientRect();
    if (!size) return 0;
    const center = top + size / 2;
    const start = Math.min(this.#arrival.start, (center + scrollY) / height);
    const end = Math.max(this.#arrival.end, (center + scrollY - scrollEnd) / height + Station.#END_MARGIN);
    return new Interval(start, end).shareOf(center / height);
  }

  createLayout() {
    throw new Error(`${this.constructor.name} must implement createLayout`);
  }

  update() {
    throw new Error(`${this.constructor.name} must implement update`);
  }

  show() {}

  release() {}
}
