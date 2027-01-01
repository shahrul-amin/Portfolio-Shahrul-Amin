/** A closed route in the shape of a rounded rectangle. It gives the position and direction at any distance along it. */
export default class Route {
  #pieces;

  constructor(halfWidth, halfDepth, radius) {
    this.halfWidth = halfWidth;
    this.halfDepth = halfDepth;
    this.radius = radius;
    this.#pieces = this.#createPieces();
    this.length = this.#pieces.reduce((total, { length }) => total + length, 0);
  }

  at(distance) {
    let rest = ((distance % this.length) + this.length) % this.length;
    const piece = this.#pieces.find(({ length }) => {
      if (rest <= length) return true;
      rest -= length;
      return false;
    }) ?? this.#pieces[0];
    return piece.at(rest);
  }

  #createPieces() {
    const { halfWidth, halfDepth, radius } = this;
    const x = halfWidth - radius;
    const z = halfDepth - radius;

    return [
      this.#line(-x, halfDepth, 0, x * 2), this.#arc(x, z, 0),
      this.#line(halfWidth, z, 1, z * 2), this.#arc(x, -z, 1),
      this.#line(x, -halfDepth, 2, x * 2), this.#arc(-x, -z, 2),
      this.#line(-halfWidth, -z, 3, z * 2), this.#arc(-x, z, 3),
    ];
  }

  #line(x, z, quarter, length) {
    const angle = (quarter * Math.PI) / 2;
    return { length, at: (rest) => ({ x: x + Math.cos(angle) * rest, z: z - Math.sin(angle) * rest, angle }) };
  }

  #arc(x, z, quarter) {
    const { radius } = this;
    return {
      length: (radius * Math.PI) / 2,
      at: (rest) => {
        const angle = (quarter * Math.PI) / 2 + rest / radius;
        return { x: x + Math.sin(angle) * radius, z: z + Math.cos(angle) * radius, angle };
      },
    };
  }
}
