/** The writing on the letter: ruled lines, who it is to, what the visitor has typed and who it is from. It stays in the browser. The outer edge is clear, so the sheet has smooth sides. */
import { CanvasTexture, SRGBColorSpace } from "three";

export default class LetterPaper {
  static #WIDTH = 640;
  static #HEIGHT = 905;
  static #EDGE = 9;
  static #BORDER = 9;
  static #MARGIN = 58;
  static #FIRST_LINE = 200;
  static #LINE = 58;
  static #LINES = 9;
  static #INK = "#000000";
  static #RULE = "#c3d0ff";

  texture;

  #context;
  #written = null;

  constructor() {
    const canvas = document.createElement("canvas");
    canvas.width = LetterPaper.#WIDTH;
    canvas.height = LetterPaper.#HEIGHT;
    this.#context = canvas.getContext("2d");
    this.texture = new CanvasTexture(canvas);
    this.texture.colorSpace = SRGBColorSpace;
    this.texture.anisotropy = 8;
  }

  write({ name, message }) {
    const written = `${name}\n${message}`;
    if (written === this.#written) return;
    this.#written = written;

    this.#drawSheet();
    this.#drawText("To Shahrul", 118, 800);
    this.#wrap(message).forEach((line, index) => this.#drawText(line, this.#lineY(index), 600));
    if (name.trim()) this.#drawText(this.#shorten(`From ${name.trim()}`), LetterPaper.#HEIGHT - 84, 800);
    this.texture.needsUpdate = true;
  }

  #lineY(index) {
    return LetterPaper.#FIRST_LINE + index * LetterPaper.#LINE;
  }

  #drawSheet() {
    const context = this.#context;
    context.clearRect(0, 0, LetterPaper.#WIDTH, LetterPaper.#HEIGHT);
    this.#fillInside(LetterPaper.#EDGE, LetterPaper.#INK);
    this.#fillInside(LetterPaper.#EDGE + LetterPaper.#BORDER, "#ffffff");
    context.fillStyle = LetterPaper.#RULE;
    for (let index = 0; index < LetterPaper.#LINES; index += 1) {
      context.fillRect(LetterPaper.#MARGIN, this.#lineY(index) + 14, this.#textWidth, 4);
    }
  }

  #fillInside(inset, color) {
    this.#context.fillStyle = color;
    this.#context.fillRect(inset, inset, LetterPaper.#WIDTH - inset * 2, LetterPaper.#HEIGHT - inset * 2);
  }

  get #textWidth() {
    return LetterPaper.#WIDTH - LetterPaper.#MARGIN * 2;
  }

  #drawText(text, y, weight) {
    this.#setFont(weight);
    this.#context.fillStyle = LetterPaper.#INK;
    this.#context.fillText(text, LetterPaper.#MARGIN, y);
  }

  #setFont(weight) {
    this.#context.font = `${weight} 38px Archivo, Arial, sans-serif`;
  }

  #wrap(message) {
    this.#setFont(600);
    const lines = message.split("\n").flatMap((paragraph) => this.#wrapParagraph(paragraph));
    return lines.slice(-LetterPaper.#LINES);
  }

  #wrapParagraph(paragraph) {
    return paragraph.split(" ").reduce((lines, word) => {
      const longer = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
      if (this.#fits(longer)) lines.splice(-1, 1, longer);
      else lines.push(...(lines.at(-1) ? [] : [""]), this.#shorten(word));
      return lines;
    }, [""]).filter((line, index, lines) => line || lines.length === 1);
  }

  #shorten(text) {
    if (this.#fits(text)) return text;
    let end = text.length;
    while (end > 1 && !this.#fits(`${text.slice(0, end)}...`)) end -= 1;
    return `${text.slice(0, end)}...`;
  }

  #fits(text) {
    return this.#context.measureText(text).width <= this.#textWidth;
  }
}
