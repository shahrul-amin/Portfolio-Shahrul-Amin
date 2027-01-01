/** Loads projects from the API. Rows without a summary are older entries, so they are left out. */
import Project from "../../domain/Project.js";
import ApiRepository from "./ApiRepository.js";

export default class ProjectRepository extends ApiRepository {
  constructor(client) {
    super(client, "/projects");
  }

  toEntities(records) {
    return Project.fromList(records).filter((project) => project.hasCard);
  }
}
