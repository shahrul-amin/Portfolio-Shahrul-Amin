/** The result of comparing a drawn box with the real ones, scored by overlap the way object detectors are. */
export default class Detection {
  static #CORRECT = 0.5;
  static #CLOSE = 0.2;

  constructor(region, score) {
    this.region = region;
    this.score = score;
    Object.freeze(this);
  }

  static best(drawnBox, regions) {
    return regions
      .map((region) => new Detection(region, drawnBox.overlapWith(region.box)))
      .reduce((best, detection) => (detection.score > best.score ? detection : best));
  }

  get isCorrect() {
    return this.score >= Detection.#CORRECT;
  }

  get isClose() {
    return this.score >= Detection.#CLOSE;
  }

  get message() {
    const { name } = this.region;
    const percent = Math.round(this.score * 100);
    if (this.isCorrect) return `Correct: that's ${name}. Your box overlaps the real one by ${percent}%.`;
    if (this.isClose) return `Close: that's ${name}, but a detector needs 50% overlap to count. You got ${percent}%.`;
    return "Nothing there. Try my face.";
  }
}
