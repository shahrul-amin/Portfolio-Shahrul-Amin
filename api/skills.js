/** GET /api/skills: the skills, grouped by category. */
import { database } from '../server/database.js';
import ListEndpoint from '../server/endpoints/ListEndpoint.js';
import SkillRepository from '../server/repositories/SkillRepository.js';

export default new ListEndpoint(new SkillRepository(database)).handle;
