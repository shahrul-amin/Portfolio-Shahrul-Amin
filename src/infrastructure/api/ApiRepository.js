/** Base class for content that comes from the API. A subclass names the path and builds the domain objects. */
export default class ApiRepository {
  #client;
  #path;

  constructor(client, path) {
    this.#client = client;
    this.#path = path;
  }

  async getAll() {
    return this.toEntities(await this.#client.get(this.#path));
  }

  toEntities() {
    throw new Error(`${this.constructor.name} must implement toEntities`);
  }
}
