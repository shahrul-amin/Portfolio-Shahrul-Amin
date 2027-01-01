/** Small squares that the mouse leaves behind, on the same grid as the blocks of the portrait. A click throws some of them outwards. */
export default class PixelTrail {
  static #COUNT = 36;
  static #GRID = 9;
  static #STEP = 16;
  static #SPARKS = 10;
  static #LIFE_MS = 520;

  #pixels;
  #next = 0;
  #last = null;

  constructor(host) {
    this.#pixels = Array.from({ length: PixelTrail.#COUNT }, () => {
      const pixel = document.createElement("span");
      pixel.className = "cursor-pixel box-tone";
      return pixel;
    });
    host.replaceChildren(...this.#pixels);
  }

  follow(point, tone) {
    this.#last ??= point;
    if (Math.hypot(point.x - this.#last.x, point.y - this.#last.y) < PixelTrail.#STEP) return;
    const { x, y } = this.#last;
    this.#last = point;
    this.#drop({ x, y }, { x: 0, y: 0 }, tone);
  }

  burst(point, tone) {
    for (let index = 0; index < PixelTrail.#SPARKS; index += 1) {
      const angle = ((index + Math.random() * 0.6) / PixelTrail.#SPARKS) * Math.PI * 2;
      const distance = 26 + Math.random() * 30;
      this.#drop(point, { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance }, tone);
    }
  }

  forget() {
    this.#last = null;
  }

  #drop(point, move, tone) {
    const pixel = this.#pixels[this.#next];
    this.#next = (this.#next + 1) % this.#pixels.length;
    const [x, y] = [point.x, point.y].map((value) => Math.round(value / PixelTrail.#GRID) * PixelTrail.#GRID);

    pixel.dataset.tone = tone;
    pixel.getAnimations().forEach((animation) => animation.cancel());
    pixel.animate([
      { opacity: 1, transform: `translate(${x}px, ${y}px)` },
      { opacity: 1, transform: `translate(${x + move.x}px, ${y + move.y}px) scale(0)` },
    ], { duration: PixelTrail.#LIFE_MS, easing: "cubic-bezier(0.3, 0, 0.6, 1)" });
  }
}
