/** A sheet of paper that can fold into a paper plane. The sheet is 2 wide and 2.83 high, with its middle at zero. */
import { BufferAttribute, BufferGeometry, Vector3 } from "three";
import Interval from "../../../domain/Interval.js";

export default class FoldedSheet {
  static HEIGHT = 2 * Math.SQRT2;

  static #TOP = FoldedSheet.HEIGHT / 2;
  static #CREASE = 0.36;
  static #CORNERS = { during: new Interval(0, 0.45), angle: 3.06 };
  static #HALVES = { during: new Interval(0.35, 1), angle: 1.4 };
  static #WINGS = { during: new Interval(0.45, 1), angle: 1.52 };

  geometry = new BufferGeometry();

  #points;
  #nose = new Vector3(0, FoldedSheet.#TOP, 0);
  #cornerAxis = new Vector3(1, -1, 0).normalize();
  #wingAxis = new Vector3(FoldedSheet.#CREASE, -FoldedSheet.HEIGHT, 0).normalize();
  #middleAxis = new Vector3(0, 1, 0);

  constructor() {
    this.#points = this.#createPoints();
    const places = this.#points.flatMap(({ side, x, y }) => [(side * x + 1) / 2, y / FoldedSheet.HEIGHT + 0.5]);
    this.geometry.setAttribute("position", new BufferAttribute(new Float32Array(this.#points.length * 3), 3));
    this.geometry.setAttribute("uv", new BufferAttribute(new Float32Array(places), 2));
    this.fold(0);
  }

  fold(share) {
    const { position } = this.geometry.attributes;
    const [corners, halves, wings] = [FoldedSheet.#CORNERS, FoldedSheet.#HALVES, FoldedSheet.#WINGS]
      .map(({ during, angle }) => this.#smooth(during.shareOf(share)) * angle);

    this.#points.forEach(({ side, x, y, isCorner, isWing }, index) => {
      const point = new Vector3(x, y, 0).sub(this.#nose);
      if (isCorner) point.applyAxisAngle(this.#cornerAxis, corners);
      if (isWing) point.applyAxisAngle(this.#wingAxis, -wings);
      point.applyAxisAngle(this.#middleAxis, -halves).add(this.#nose);
      position.setXYZ(index, side * point.x, point.y, point.z);
    });

    position.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }

  #smooth(share) {
    return share * share * (3 - 2 * share);
  }

  #createPoints() {
    const top = FoldedSheet.#TOP;
    const crease = FoldedSheet.#CREASE;
    const split = crease / FoldedSheet.HEIGHT;
    const nose = [0, top];

    const triangles = [
      { points: [nose, [0, -top], [crease, -top]] },
      { points: [nose, [crease, -top], [1, top - 1]], isWing: true },
      { points: [[1, top - 1], [crease, -top], [1, -top]], isWing: true },
      { points: [nose, [1, top - split], [1, top]], isCorner: true },
      { points: [nose, [1, top - 1], [1, top - split]], isCorner: true, isWing: true },
    ];

    return [1, -1].flatMap((side) => triangles.flatMap(({ points, ...part }) => (
      (side === 1 ? points : [...points].reverse()).map(([x, y]) => ({ side, x, y, ...part }))
    )));
  }
}
