/** Every form the travelling object can take, each with its resting angle and how strongly it turns to the mouse. Forms are built once, when first needed. */
import { ARROW_UP, CAR_SIDE, CODE, LETTER, PHONE_SCREEN } from "./pictures.js";
import VoxelModel from "./VoxelModel.js";

export default class FormLibrary {
  static #PORTRAIT_BLOCKS = 260;

  #forms = new Map();

  #recipes = {
    portrait: { create: () => this.#createPortrait(), pose: [0, 0, 0], look: 0, sway: 0 },
    eye: { create: () => this.#createEye(), pose: [0, 0, 0], look: 1, sway: 0.08 },
    drone: { create: () => this.#createDrone(), pose: [0.5, 0.5, 0], look: 0.25, sway: 0.14 },
    phone: { create: () => this.#createPhone(), pose: [0.12, -0.5, 0.08], look: 0.3, sway: 0.3 },
    chart: { create: () => this.#createChart(), pose: [0.3, -0.55, 0], look: 0.3, sway: 0.3 },
    car: { create: () => this.#createCar(), pose: [0.28, -0.6, 0], look: 0.3, sway: 0.35 },
    layers: { create: () => this.#createLayers(), pose: [0.5, 0.75, 0], look: 0.2, sway: 0.3 },
    chip: { create: () => this.#createChip(), pose: [-0.35, 0.45, 0.1], look: 0.4, sway: 0.3 },
    camera: { create: () => this.#createCamera(), pose: [0.18, -0.5, 0], look: 0.5, sway: 0.2 },
    cloud: { create: () => this.#createCloud(), pose: [0.1, -0.3, 0], look: 0.3, sway: 0.3 },
    code: { create: () => this.#createCode(), pose: [0.1, -0.4, 0], look: 0.4, sway: 0.25 },
    cube: { create: () => this.#createCube(), pose: [0.5, 0.7, 0], look: 0.2, sway: 0.5 },
    letter: { create: () => this.#createLetter(), pose: [-0.1, -0.34, -0.07], look: 0.2, sway: 0.09 },
  };

  get names() {
    return Object.keys(this.#recipes);
  }

  get largest() {
    return Math.max(...this.names.map((name) => this.get(name).blocks.length));
  }

  get(name) {
    const key = name in this.#recipes ? name : "cube";
    if (!this.#forms.has(key)) {
      const { create, ...rest } = this.#recipes[key];
      this.#forms.set(key, { name: key, ...rest, ...create() });
    }
    return this.#forms.get(key);
  }

  #createPortrait() {
    const spread = () => Math.random() - 0.5;
    const blocks = Array.from({ length: FormLibrary.#PORTRAIT_BLOCKS }, () => ({
      color: Math.random() < 0.75 ? "ink" : "taxi",
      place: [spread() * 0.6, spread() * 0.6, spread() * 0.2],
    }));
    return { cell: 0, blocks };
  }

  #createEye() {
    return new VoxelModel().ball([0, 0, 0], 7.4, (x, y, z, distance) => {
      const front = z / Math.max(distance, 1);
      if (x <= -1 && x >= -2 && y >= 1 && y <= 2 && z > 0) return "paper";
      if (front > 0.945) return "ink";
      if (front > 0.79) return "blue";
      return front > 0.74 ? "ink" : "pale";
    }).build();
  }

  #createDrone() {
    const model = new VoxelModel();
    for (let step = 2; step <= 7; step += 1) {
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([x, z]) => {
        model.set(x * step, 1, z * step, "ink").set(x * step, 1, z * (step - 1), "ink");
      });
    }
    [[7, 7], [7, -7], [-7, 7], [-7, -7]].forEach(([x, z]) => {
      model.set(x, 2, z, "ink").ring([x, 3, z], 2.6, 3.7, "taxi");
      model.box([x - 2, 3, z], [5, 1, 1], "ink");
    });
    return model
      .box([-3, 0, -3], [7, 3, 7], "ink")
      .box([-2, 3, -2], [5, 1, 5], "taxi")
      .box([-1, -2, 1], [3, 2, 3], "blue")
      .build();
  }

  #createPhone() {
    return new VoxelModel()
      .box([-1, -2, 0], [9, 16, 2], "ink")
      .picture(PHONE_SCREEN, 2, 1)
      .build();
  }

  #createChart() {
    const model = new VoxelModel().box([-1, -1, -1], [17, 1, 5], "ink");
    [[4, "blue"], [8, "taxi"], [6, "blue"], [12, "ink"]].forEach(([height, color], index) => {
      model.box([index * 4, 0, 0], [3, height, 3], color);
    });
    return model.build();
  }

  #createCar() {
    return new VoxelModel()
      .picture(CAR_SIDE, 0, 7)
      .box([4, 7, 1], [7, 1, 5], "blue")
      .build();
  }

  #createLayers() {
    return new VoxelModel()
      .box([0, 0, 0], [11, 2, 11], "blue")
      .box([0, 4, 0], [11, 2, 11], "paper")
      .box([0, 8, 0], [11, 2, 11], "taxi")
      .build();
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
    return model.build();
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
    return model.set(6, 5, 6, "paper").build();
  }

  #createCloud() {
    const color = (x, y) => (y < -1 ? "glass" : "paper");
    return new VoxelModel()
      .ball([0, 1, 0], 5.2, color)
      .ball([-6, -1, 0], 3.6, color)
      .ball([6, -1, 0], 4.1, color)
      .box([-7, -4, -2], [15, 2, 5], "glass")
      .picture(ARROW_UP.map((row) => `.${row}`), 6, 1)
      .build();
  }

  #createCode() {
    return new VoxelModel().picture(CODE, 0, 3).build();
  }

  #createCube() {
    return new VoxelModel()
      .box([0, 0, 0], [8, 8, 8], "taxi")
      .box([2, 2, 7], [4, 4, 1], "blue")
      .build();
  }

  #createLetter() {
    return new VoxelModel().picture(LETTER, 0, 1).build();
  }
}
