/** The Contact section: the form with the 3D letter next to it, and links. */
import { CV, SOCIALS } from "../../content/profile.js";
import { useController } from "../core/useController.js";
import { useStore } from "../core/useStore.js";
import { BOX_TONES } from "../tracker/boxTones.js";
import ContactForm from "./ContactForm.jsx";
import LetterController from "./letter/LetterController.js";

const Contact = () => {
  const letter = useController(LetterController);
  const hasLetter = useStore(letter.isReady);

  return (
    <section id="contact" tabIndex={-1} className="section contact on-taxi" data-tone={BOX_TONES.taxi} aria-labelledby="contact-heading">
      <div className="wrap">
        <h2 id="contact-heading" className="contact-heading" data-track="Write to me">Have a role or a project?</h2>

        <div className={`contact-body ${hasLetter ? "has-letter" : ""}`}>
          <ContactForm />
          <div data-part="letter-spot" data-form="letter" className="letter-spot" />
        </div>

        <ul className="foot" aria-label="Links">
          {SOCIALS.map(({ label, href }) => <li key={label}><a href={href} className="link">{label}</a></li>)}
          <li><a href={CV.url} download={CV.filename} className="link">CV</a></li>
          <li><a href="#top" className="link">Back to top</a></li>
        </ul>
      </div>

      <div ref={letter.attach} className="letter-stage" aria-hidden="true" />
    </section>
  );
};

export default Contact;
