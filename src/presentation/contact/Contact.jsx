/** The Contact section: the form, links and, where there is room next to the form, the 3D letter. */
import { CV, SOCIALS } from "../../content/profile.js";
import { useController } from "../core/useController.js";
import { useServices } from "../core/useServices.js";
import { useStore } from "../core/useStore.js";
import { BOX_TONES } from "../tracker/boxTones.js";
import ContactForm from "./ContactForm.jsx";
import LetterController from "./letter/LetterController.js";

const Contact = () => {
  const letter = useController(LetterController);
  const { viewport } = useServices();
  const isSmall = useStore(viewport.smallScreen);
  const hasLetter = useStore(letter.isReady);

  return (
    <section id="contact" tabIndex={-1} className="section contact on-taxi" data-tone={BOX_TONES.taxi} aria-labelledby="contact-heading">
      <div className="wrap">
        <h2 id="contact-heading" className="contact-heading" data-track="Write to me">Have a role or a project?</h2>

        <div className={`contact-body ${hasLetter ? "has-letter" : ""}`}>
          <ContactForm />
          {!isSmall && (
            <div
              data-part="letter-spot"
              data-picture="letter"
              data-place="letter-stage"
              data-mark="contact-heading"
              data-arrive="1.3 0.32"
              className="letter-spot"
            />
          )}
        </div>

        <ul className="foot" aria-label="Links">
          {SOCIALS.map(({ label, href }) => <li key={label}><a href={href} className="link">{label}</a></li>)}
          <li><a href={CV.url} download={CV.filename} className="link">CV</a></li>
          <li><a href="#top" className="link">Back to top</a></li>
        </ul>
      </div>

      {!isSmall && <div id="letter-stage" ref={letter.attach} className="letter-stage" aria-hidden="true" />}
    </section>
  );
};

export default Contact;
