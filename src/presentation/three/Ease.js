/** A number that moves smoothly towards its goal, at the same speed on every screen refresh rate. */
export default class Ease {
  #easeMs;

  constructor(value, easeMs) {
    this.value = value;
    this.goal = value;
    this.#easeMs = easeMs;
  }

  update(elapsed) {
    this.value += (this.goal - this.value) * (1 - Math.exp(-elapsed / this.#easeMs));
    return this.value;
  }

  jump(value) {
    this.value = value;
    this.goal = value;
  }
}
