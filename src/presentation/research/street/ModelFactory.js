/** Builds the vehicles and the people. Each one faces along the x axis and stands on the ground at zero. */
export default class ModelFactory {
  #kit;

  constructor(kit) {
    this.#kit = kit;
  }

  create(name) {
    const builders = {
      taxi: () => this.#createCar("taxi", true),
      car: () => this.#createCar("paper", false),
      bus: () => this.#createBus(),
      man: () => this.#createMan(),
      woman: () => this.#createWoman(),
    };
    return builders[name]();
  }

  #createCar(color, isTaxi) {
    const kit = this.#kit;
    const body = [[-1.1, 0.22], [-1.14, 0.7], [-0.95, 0.78], [0.72, 0.76], [1.1, 0.62], [1.14, 0.22]];
    const cabin = [[-0.82, 0.76], [-0.58, 1.22], [0.3, 1.22], [0.66, 0.76]];
    const window = [[-0.7, 0.8], [-0.51, 1.15], [0.25, 1.15], [0.53, 0.8]];
    const parts = [
      kit.profile(color, body, 1.04),
      kit.profile(color, cabin, 0.86),
      kit.profile("ink", window, 0.9),
      kit.box(color, [0.07, 0.4, 0.92], [-0.12, 0.79, 0]),
      kit.box("ink", [0.05, 0.1, 0.84], [1.13, 0.5, 0]),
      ...this.#createWheels(0.25, [-0.66, 0.68], 0.48),
    ];
    if (isTaxi) {
      parts.push(kit.box("ink", [0.2, 0.13, 0.42], [-0.14, 1.22, 0]));
      for (let index = 0; index < 9; index += 1) {
        parts.push(kit.box("ink", [0.1, 0.08, 1.06], [-0.92 + index * 0.2, index % 2 ? 0.5 : 0.58, 0]));
      }
    }
    return kit.group(...parts);
  }

  #createBus() {
    const kit = this.#kit;
    const windows = [-1.38, -0.78, -0.18, 0.42].map((x) => kit.box("glass", [0.48, 0.5, 1.24], [x, 1.02, 0]));
    return kit.group(
      kit.box("ink", [3.7, 1.55, 1.2], [0, 0.24, 0]),
      ...windows,
      kit.box("glass", [0.42, 1.1, 1.24], [1.1, 0.42, 0]),
      kit.box("glass", [0.06, 0.66, 1.02], [1.84, 0.9, 0]),
      kit.box("taxi", [2.7, 0.1, 1.24], [-0.42, 0.72, 0]),
      kit.box("taxi", [1.2, 0.09, 0.66], [-0.5, 1.79, 0]),
      ...this.#createWheels(0.3, [-1.1, 1.05], 0.56),
    );
  }

  #createWheels(radius, positions, side) {
    return positions.flatMap((x) => [side, -side].map((z) => this.#kit.wheel(radius, [x, z])));
  }

  #createMan() {
    const kit = this.#kit;
    return kit.group(
      kit.ball("ink", 0.17, [0, 1.3, 0]),
      kit.box("taxi", [0.24, 0.56, 0.42], [0, 0.54, 0]),
      ...this.#createLegs(0.56),
    );
  }

  #createWoman() {
    const kit = this.#kit;
    return kit.group(
      kit.ball("ink", 0.17, [0, 1.3, 0]),
      kit.cone("ink", [0.08, 0.32, 0.74], [0, 0.36, 0]),
      kit.box("taxi", [0.22, 0.24, 0.1], [0, 0.5, 0.36]),
      ...this.#createLegs(0.38),
    );
  }

  #createLegs(height) {
    return [-0.11, 0.11].map((z) => {
      const leg = this.#kit.group(this.#kit.box("ink", [0.14, height, 0.14], [0, -height, 0]));
      leg.position.set(0, height, z);
      leg.name = "leg";
      return leg;
    });
  }
}
