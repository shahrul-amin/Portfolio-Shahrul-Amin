/** Loads skills from the API, in groups. */
import SkillGroup from "../../domain/SkillGroup.js";
import ApiRepository from "./ApiRepository.js";

export default class SkillRepository extends ApiRepository {
  constructor(client) {
    super(client, "/skills");
  }

  toEntities(groups) {
    return SkillGroup.fromRecords(groups);
  }
}
