/** Sends the contact form to the form service. */
export default class FormGateway {
  #url;

  constructor(url) {
    this.#url = url;
  }

  async send(message) {
    const response = await fetch(this.#url, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: message,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  }
}
