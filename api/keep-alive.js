/** /api/keep-alive: the scheduled call that keeps the database awake. */
import { database } from '../server/database.js';
import KeepAliveEndpoint from '../server/endpoints/KeepAliveEndpoint.js';
import KeepAliveRepository from '../server/repositories/KeepAliveRepository.js';

export default new KeepAliveEndpoint(new KeepAliveRepository(database)).handle;
