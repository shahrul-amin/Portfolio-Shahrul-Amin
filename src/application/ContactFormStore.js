/** The status of the contact form: idle, sending, sent or error. */
import Store from "./Store.js";

export default class ContactFormStore extends Store {
  #gateway;

  constructor(gateway) {
    super("idle");
    this.#gateway = gateway;
  }

  async send(message) {
    this.set("sending");

    try {
      await this.#gateway.send(message);
      this.set("sent");
      return true;
    } catch (error) {
      console.error("The contact form failed:", error);
      this.set("error");
      return false;
    }
  }
}
