/** GET /api/projects: the project cards. */
import { database } from '../server/database.js';
import ListEndpoint from '../server/endpoints/ListEndpoint.js';
import ProjectRepository from '../server/repositories/ProjectRepository.js';

export default new ListEndpoint(new ProjectRepository(database)).handle;
