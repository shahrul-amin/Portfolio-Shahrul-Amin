/** A station where the blocks build a flat picture: an image, or the canvas of another 3D scene. The real picture takes over once it is complete. */
import { Texture } from "three";
import Box from "../../../domain/Box.js";
import Interval from "../../../domain/Interval.js";
import PicturePixels from "./PicturePixels.js";
import Station from "./Station.js";

export default class PictureStation extends Station {
  static #SAMPLE = 48;

  #subject = { x: Interval.UNIT, y: Interval.UNIT };

  get picture() {
    return this.isLive ? this.place.querySelector("canvas") : this.element;
  }

  get isReady() {
    const { picture } = this;
    return Boolean(picture?.width) && picture.complete !== false;
  }

  get box() {
    const { picture } = this;
    if (!picture) return super.box;
    const box = Box.fromRect(picture.getBoundingClientRect());
    const scale = Math.min(box.width / this.#width, box.height / this.#height) || 1;
    const width = this.#width * scale;
    const height = this.#height * scale;
    return new Box(box.centerX - width / 2, box.centerY - height / 2, width, height);
  }

  get subject() {
    const { x, y, width, height } = this.box;
    const { x: across, y: down } = this.#subject;
    return Box.fromCorners(
      { x: x + across.start * width, y: y + down.start * height },
      { x: x + across.end * width, y: y + down.end * height },
    );
  }

  get isLive() {
    return !this.place.matches("img");
  }

  get #width() {
    return this.picture.naturalWidth ?? this.picture.width;
  }

  get #height() {
    return this.picture.naturalHeight ?? this.picture.height;
  }

  chooseColumns(count) {
    const sample = this.#readCells(PictureStation.#SAMPLE);
    if (!sample.cells.length) return 0;
    const visibleShare = sample.cells.length / (sample.columns * sample.rows);
    let columns = Math.ceil(Math.sqrt((count * this.#width) / (this.#height * visibleShare)));
    while (this.#readCells(columns).cells.length > count) columns -= 1;
    return columns;
  }

  createLayout(count) {
    const size = this.isReady ? this.chooseColumns(count) : 0;
    if (!size) return null;
    const { columns, rows, cells } = this.#readCells(size);
    this.#subject = { x: this.#measure(cells, 0, columns), y: this.#measure(cells, 1, rows) };
    this.grid = [columns, rows];
    this.#createMap();

    return Array.from({ length: count }, (_, rank) => {
      const index = Math.floor((rank * cells.length) / count);
      const isRepeat = rank > 0 && index === Math.floor(((rank - 1) * cells.length) / count);
      const [column, row] = cells[index];
      const place = [(column + 0.5) / columns, (row + 0.5) / rows, 0];
      return { place, color: "ink", cell: [column, row], scale: isRepeat ? 0 : 1, height: 1 - place[1] };
    });
  }

  update() {
    const { x, y, width, height } = this.box;
    const [columns, rows] = this.grid;
    this.matrix.makeScale(width, -height, 1).setPosition(x, -y, 0);
    if (this.isPicture) this.block.set(width / columns, height / rows, width / columns);
    this.shade = Number(this.element.nextElementSibling?.style.opacity ?? 0);
  }

  show(isVisible) {
    const isBuilt = String(isVisible || !this.isReady);
    if (this.place.dataset.built !== isBuilt) this.place.dataset.built = isBuilt;
  }

  release() {
    delete this.place.dataset.built;
    this.map?.dispose();
    this.map = null;
  }

  #readCells(columns) {
    const rows = Math.round((columns * this.#height) / this.#width);
    return { columns, rows, cells: new PicturePixels(this.picture, columns, rows).cells };
  }

  #measure(cells, axis, length) {
    const values = cells.map((cell) => cell[axis]);
    return new Interval(Math.min(...values) / length, (Math.max(...values) + 1) / length);
  }

  #createMap() {
    this.map?.dispose();
    this.map = new Texture(this.picture);
    this.map.premultiplyAlpha = true;
    this.map.needsUpdate = true;
    if (!this.isLive) return;
    this.map.generateMipmaps = false;
    this.map.minFilter = this.map.magFilter;
  }
}
