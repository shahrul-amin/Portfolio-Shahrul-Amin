/** A shape made of coloured blocks on a grid. `split` makes the blocks finer. `build` keeps the blocks that can be seen, from top to bottom, and makes the shape fit a size of one from every side. */
export default class VoxelModel {
  static #LETTERS = { k: "ink", w: "paper", y: "taxi", b: "blue", p: "pale", r: "road", g: "glass" };
  static #SIDES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

  #blocks = new Map();

  set(x, y, z, color) {
    this.#blocks.set([x, y, z].join(), { x, y, z, color });
    return this;
  }

  box([x, y, z], [width, height, depth], color) {
    for (let i = 0; i < width; i += 1) {
      for (let j = 0; j < height; j += 1) {
        for (let k = 0; k < depth; k += 1) this.set(x + i, y + j, z + k, color);
      }
    }
    return this;
  }

  ball([x, y, z], radius, colorAt) {
    const reach = Math.ceil(radius);
    for (let i = -reach; i <= reach; i += 1) {
      for (let j = -reach; j <= reach; j += 1) {
        for (let k = -reach; k <= reach; k += 1) {
          const distance = Math.hypot(i, j, k);
          if (distance <= radius) this.set(x + i, y + j, z + k, colorAt(i, j, k, distance));
        }
      }
    }
    return this;
  }

  ring([x, y, z], inner, outer, color) {
    const reach = Math.ceil(outer);
    for (let i = -reach; i <= reach; i += 1) {
      for (let k = -reach; k <= reach; k += 1) {
        const distance = Math.hypot(i, k);
        if (distance >= inner && distance <= outer) this.set(x + i, y, z + k, color);
      }
    }
    return this;
  }

  picture(rows, z, depth) {
    rows.forEach((row, index) => [...row].forEach((letter, x) => {
      const color = VoxelModel.#LETTERS[letter];
      if (color) this.box([x, rows.length - 1 - index, z], [1, 1, depth], color);
    }));
    return this;
  }

  split(parts) {
    const whole = [...this.#blocks.values()];
    this.#blocks.clear();
    whole.forEach(({ x, y, z, color }) => this.box([x * parts, y * parts, z * parts], [parts, parts, parts], color));
    return this;
  }

  build() {
    const visible = [...this.#blocks.values()]
      .filter((block) => this.#isVisible(block))
      .sort((a, b) => b.y - a.y || a.x - b.x || a.z - b.z);
    const [x, y, z] = ["x", "y", "z"].map((axis) => this.#measure(visible, axis));
    const reach = Math.max(...visible.map((block) => Math.hypot(block.x - x.middle, block.z - z.middle)));
    const cell = 1 / Math.max(reach * 2 + 1, y.length);

    return {
      cell,
      blocks: visible.map((block) => ({
        color: block.color,
        place: [(block.x - x.middle) * cell, (block.y - y.middle) * cell, (block.z - z.middle) * cell],
      })),
    };
  }

  #isVisible({ x, y, z }) {
    return VoxelModel.#SIDES.some(([i, j, k]) => !this.#blocks.has([x + i, y + j, z + k].join()));
  }

  #measure(blocks, axis) {
    const values = blocks.map((block) => block[axis]);
    const [low, high] = [Math.min(...values), Math.max(...values)];
    return { length: high - low + 1, middle: (low + high) / 2 };
  }
}
