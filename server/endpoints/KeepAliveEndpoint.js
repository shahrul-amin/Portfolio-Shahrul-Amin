/** The API route that Vercel calls four times a day to keep the database awake. It is never cached and accepts any method. */
import Endpoint from './Endpoint.js';

export default class KeepAliveEndpoint extends Endpoint {
  #repository;

  constructor(repository) {
    super();
    this.#repository = repository;
  }

  accepts() {
    return true;
  }

  async respond(response) {
    this.#preventCaching(response);
    await this.#repository.ping();
    return response.status(200).json({ success: true });
  }

  fail(response, error) {
    console.error('Keep-alive failed:', error);
    return response.status(500).json({ success: false });
  }

  #preventCaching(response) {
    response.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    response.setHeader('Pragma', 'no-cache');
    response.setHeader('Expires', '0');
  }
}
