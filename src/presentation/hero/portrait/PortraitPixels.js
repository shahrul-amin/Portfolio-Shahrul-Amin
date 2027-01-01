/** Reads the portrait at block size, to know which blocks have something to show. */
export default class PortraitPixels {
  static #VISIBLE_ALPHA = 6;

  #columns;
  #rows;
  #pixels;

  constructor(image, columns, rows) {
    this.#columns = columns;
    this.#rows = rows;
    this.#pixels = this.#read(image);
  }

  isVisible(column, row) {
    const index = Math.min(row, this.#rows - 1) * this.#columns + column;
    return this.#pixels[index * 4 + 3] > PortraitPixels.#VISIBLE_ALPHA;
  }

  #read(image) {
    const canvas = document.createElement("canvas");
    canvas.width = this.#columns;
    canvas.height = this.#rows;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0, this.#columns, this.#rows);
    return context.getImageData(0, 0, this.#columns, this.#rows).data;
  }
}
