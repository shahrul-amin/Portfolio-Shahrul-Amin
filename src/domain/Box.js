/** An immutable rectangle with the geometry that the boxes and the 3D scenes share. */
export default class Box {
  static #SIDES = ["x", "y", "width", "height"];

  constructor(x, y, width, height) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    Object.freeze(this);
  }

  static fromRect({ left, top, width, height }) {
    return new Box(left, top, width, height);
  }

  static fromCorners(a, b) {
    return new Box(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  }

  get right() {
    return this.x + this.width;
  }

  get bottom() {
    return this.y + this.height;
  }

  get centerX() {
    return this.x + this.width / 2;
  }

  get centerY() {
    return this.y + this.height / 2;
  }

  expand(padding) {
    return new Box(this.x - padding, this.y - padding, this.width + padding * 2, this.height + padding * 2);
  }

  follow(from, to) {
    return this.#mapSides((side) => this[side] + to[side] - from[side]);
  }

  approach(target, share) {
    return this.#mapSides((side) => this[side] + (target[side] - this[side]) * share);
  }

  distanceTo(other) {
    return Math.max(...Box.#SIDES.map((side) => Math.abs(this[side] - other[side])));
  }

  #mapSides(change) {
    return new Box(...Box.#SIDES.map(change));
  }
}
