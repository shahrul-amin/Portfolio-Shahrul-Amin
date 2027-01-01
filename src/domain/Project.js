/** A project shown as a card in the Work section. */
export default class Project {
  constructor({ title, summary, builtWith, cardColor, kind, imgSrc, projectLink }) {
    this.title = title;
    this.summary = summary;
    this.builtWith = builtWith;
    this.cardColor = cardColor;
    this.kind = kind;
    this.image = imgSrc;
    this.link = projectLink;
    Object.freeze(this);
  }

  static fromList(records) {
    return records.map((record) => new Project(record));
  }

  get hasCard() {
    return Boolean(this.summary);
  }
}
