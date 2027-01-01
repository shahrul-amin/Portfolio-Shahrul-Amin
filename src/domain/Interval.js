/** A number range that can clamp a value, say how far along it is, and give the value at a share of the way. */
export default class Interval {
  static UNIT = new Interval(0, 1);

  constructor(start, end) {
    this.start = start;
    this.end = end;
    Object.freeze(this);
  }

  clamp(value) {
    return Math.min(this.end, Math.max(this.start, value));
  }

  shareOf(value) {
    return Interval.UNIT.clamp((value - this.start) / (this.end - this.start));
  }

  valueAt(share) {
    return this.start + (this.end - this.start) * share;
  }
}
