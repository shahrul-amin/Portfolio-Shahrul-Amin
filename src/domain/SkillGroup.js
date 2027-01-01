/** A named group of skills, such as "Computer vision". */
import Skill from "./Skill.js";

export default class SkillGroup {
  constructor(name, skills) {
    this.name = name;
    this.skills = skills;
    Object.freeze(this);
  }

  static fromRecords(groups) {
    return Object.entries(groups).map(([name, records]) => (
      new SkillGroup(name, records.map((record) => new Skill(record)))
    ));
  }
}
