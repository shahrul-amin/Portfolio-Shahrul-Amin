/** An immutable rectangle with the geometry that the tracker and the drawing game share. */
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

  get area() {
    return this.width * this.height;
  }

  get shortSide() {
    return Math.min(this.width, this.height);
  }

  get longSide() {
    return Math.max(this.width, this.height);
  }

  expand(padding) {
    return new Box(this.x - padding, this.y - padding, this.width + padding * 2, this.height + padding * 2);
  }

  crop([left, top, right, bottom]) {
    return new Box(
      this.x + this.width * left,
      this.y + this.height * top,
      this.width * (right - left),
      this.height * (bottom - top),
    );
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

  overlapWith(other) {
    const width = Math.min(this.right, other.right) - Math.max(this.x, other.x);
    const height = Math.min(this.bottom, other.bottom) - Math.max(this.y, other.y);
    if (width <= 0 || height <= 0) return 0;
    const shared = width * height;
    return shared / (this.area + other.area - shared);
  }

  #mapSides(change) {
    return new Box(...Box.#SIDES.map(change));
  }
}
