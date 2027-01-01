/** Every 3D object the blocks can build, each with its resting angle and how strongly it turns to the mouse. Forms are built once, when first needed. */
import { ARROW_UP, CODE } from "./pictures.js";
import VoxelModel from "./VoxelModel.js";

export default class FormLibrary {
  #forms = new Map();

  #recipes = {
    eye: { create: () => this.#createEye(), pose: [0, 0, 0], look: 1, sway: 0.08 },
    chip: { create: () => this.#createChip(), pose: [-0.35, 0.45, 0.1], look: 0.4, sway: 0.3 },
    camera: { create: () => this.#createCamera(), pose: [0.18, -0.5, 0], look: 0.5, sway: 0.2 },
    cloud: { create: () => this.#createCloud(), pose: [0.1, -0.3, 0], look: 0.3, sway: 0.3 },
    code: { create: () => this.#createCode(), pose: [0.1, -0.4, 0], look: 0.4, sway: 0.25 },
    cube: { create: () => this.#createCube(), pose: [0.5, 0.7, 0], look: 0.2, sway: 0.5 },
  };

  get(name) {
    const key = name in this.#recipes ? name : "cube";
    if (!this.#forms.has(key)) {
      const { create, ...rest } = this.#recipes[key];
      this.#forms.set(key, { name: key, ...rest, ...create() });
    }
    return this.#forms.get(key);
  }

  #createEye() {
    return new VoxelModel().ball([0, 0, 0], 12.4, (x, y, z, distance) => {
      const front = z / Math.max(distance, 1);
      if (x <= -2 && x >= -4 && y >= 2 && y <= 4 && z > 0) return "paper";
      if (front > 0.945) return "ink";
      if (front > 0.79) return "blue";
      return front > 0.755 ? "ink" : "pale";
    }).build();
  }

  #createChip() {
    const model = new VoxelModel()
      .box([0, 0, 0], [13, 13, 2], "taxi")
      .box([3, 3, 2], [7, 7, 1], "blue")
      .box([5, 5, 3], [3, 3, 1], "paper");
    for (let pin = 1; pin < 13; pin += 3) {
      model.box([pin, -2, 0], [1, 2, 1], "paper").box([pin, 13, 0], [1, 2, 1], "paper");
      model.box([-2, pin, 0], [2, 1, 1], "paper").box([13, pin, 0], [2, 1, 1], "paper");
    }
    return model.split(2).build();
  }

  #createCamera() {
    const model = new VoxelModel()
      .box([0, 0, 0], [15, 9, 5], "paper")
      .box([0, 6, 0], [15, 1, 5], "taxi")
      .box([4, 9, 1], [6, 2, 3], "paper")
      .box([12, 9, 1], [2, 1, 2], "taxi");
    for (let x = -4; x <= 4; x += 1) {
      for (let y = -4; y <= 4; y += 1) {
        const distance = Math.hypot(x, y);
        if (distance <= 4.2) model.box([7 + x, 4 + y, 5], [1, 1, distance > 2.9 ? 3 : 1], distance > 2.9 ? "road" : "blue");
      }
    }
    return model.set(6, 5, 6, "paper").split(2).build();
  }

  #createCloud() {
    const color = (x, y) => (y < -1 ? "glass" : "paper");
    return new VoxelModel()
      .ball([0, 1, 0], 5.2, color)
      .ball([-6, -1, 0], 3.6, color)
      .ball([6, -1, 0], 4.1, color)
      .box([-7, -4, -2], [15, 2, 5], "glass")
      .picture(ARROW_UP.map((row) => `.${row}`), 6, 1)
      .split(2)
      .build();
  }

  #createCode() {
    return new VoxelModel().picture(CODE, 0, 3).split(2).build();
  }

  #createCube() {
    return new VoxelModel()
      .box([0, 0, 0], [8, 8, 8], "taxi")
      .box([2, 2, 7], [4, 4, 1], "blue")
      .split(2)
      .build();
  }
}
