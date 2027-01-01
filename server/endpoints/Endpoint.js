/** Base class for an API route. It answers a request and turns a failure into an error response. */
export default class Endpoint {
  handle = async (request, response) => {
    if (!this.accepts(request.method)) {
      return response.status(405).json({ error: 'Method not allowed' });
    }

    try {
      return await this.respond(response);
    } catch (error) {
      return this.fail(response, error);
    }
  };

  accepts(method) {
    return method === 'GET';
  }

  respond() {
    throw new Error(`${this.constructor.name} must implement respond`);
  }

  fail(response, error) {
    return response.status(500).json({ error: error.message });
  }
}
