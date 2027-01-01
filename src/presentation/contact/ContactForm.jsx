/** The contact form. It clears when the message is sent and keeps the text when it is not. */
import { EMAIL, FORM_URL } from "../../content/profile.js";
import { useServices } from "../core/useServices.js";
import { useStore } from "../core/useStore.js";

const RESULTS = {
  sent: "Message sent. Thank you.",
  error: `Your message was not sent. Try again, or email me at ${EMAIL}.`,
};

const ContactForm = () => {
  const { contactForm } = useServices();
  const status = useStore(contactForm);

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (await contactForm.send(new FormData(form))) form.reset();
  };

  return (
    <form action={FORM_URL} method="POST" className="form" onSubmit={submit}>
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required className="field" />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" />
      </div>

      <div className="form-wide">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required className="field" />
      </div>

      <div className="form-wide form-send">
        <button type="submit" className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <p role="status" className="form-status">{RESULTS[status]}</p>
      </div>
    </form>
  );
};

export default ContactForm;
