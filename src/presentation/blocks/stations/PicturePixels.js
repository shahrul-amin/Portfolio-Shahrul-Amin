/** Reads a picture at block size, to know which blocks have something to show. */
export default class PicturePixels {
  static #VISIBLE_ALPHA = 6;

  #columns;
  #rows;
  #pixels;

  constructor(picture, columns, rows) {
    this.#columns = columns;
    this.#rows = rows;
    this.#pixels = this.#read(picture);
  }

  get cells() {
    return Array.from({ length: this.#columns * this.#rows }, (_, index) => index)
      .filter((index) => this.#pixels[index * 4 + 3] > PicturePixels.#VISIBLE_ALPHA)
      .map((index) => [index % this.#columns, Math.floor(index / this.#columns)]);
  }

  #read(picture) {
    const canvas = document.createElement("canvas");
    canvas.width = this.#columns;
    canvas.height = this.#rows;
    const context = canvas.getContext("2d");
    context.drawImage(picture, 0, 0, this.#columns, this.#rows);
    return context.getImageData(0, 0, this.#columns, this.#rows).data;
  }
}
