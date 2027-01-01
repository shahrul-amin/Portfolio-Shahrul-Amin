/** The 3D letter: a sheet with writing on the front and nothing on the back. */
import { BackSide, Group, Mesh, MeshLambertMaterial } from "three";
import FoldedSheet from "./FoldedSheet.js";
import LetterPaper from "./LetterPaper.js";

export default class Letter {
  model = new Group();

  #sheet = new FoldedSheet();
  #paper = new LetterPaper();
  #folded = 0;

  constructor() {
    const { geometry } = this.#sheet;
    const front = new MeshLambertMaterial({ map: this.#paper.texture, transparent: true });
    const back = new MeshLambertMaterial({ color: "#eef2ff", side: BackSide });
    [front, back].forEach((material) => {
      const mesh = new Mesh(geometry, material);
      mesh.frustumCulled = false;
      this.model.add(mesh);
    });
  }

  write(text) {
    this.#paper.write(text);
  }

  fold(share) {
    if (share === this.#folded) return;
    this.#folded = share;
    this.#sheet.fold(share);
  }
}
