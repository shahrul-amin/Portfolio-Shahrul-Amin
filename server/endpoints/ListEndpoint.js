/** An API route that returns everything from one repository. */
import Endpoint from './Endpoint.js';

export default class ListEndpoint extends Endpoint {
  #repository;

  constructor(repository) {
    super();
    this.#repository = repository;
  }

  async respond(response) {
    return response.status(200).json(await this.#repository.getAll());
  }
}
