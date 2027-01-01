/** One tool or skill, with a short description of what it is. */
export default class Skill {
  constructor({ label, desc }) {
    this.label = label;
    this.description = desc;
    Object.freeze(this);
  }
}
