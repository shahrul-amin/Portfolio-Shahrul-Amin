/** The Contact section: email, form and links. */
import { CV, EMAIL, SOCIALS } from "../../content/profile.js";
import { BOX_TONES } from "../tracker/boxTones.js";
import ContactForm from "./ContactForm.jsx";
import CopyEmailButton from "./CopyEmailButton.jsx";

const Contact = () => (
  <section id="contact" tabIndex={-1} className="section contact on-taxi" data-tone={BOX_TONES.taxi} aria-labelledby="contact-heading">
    <div className="wrap">
      <h2 id="contact-heading" className="contact-heading">Have a role or a project?</h2>

      <div className="contact-email">
        <a href={`mailto:${EMAIL}`} data-track="Write to me">{EMAIL}</a>
        <CopyEmailButton />
      </div>

      <ContactForm />

      <ul className="foot" aria-label="Links">
        {SOCIALS.map(({ label, href }) => <li key={label}><a href={href} className="link">{label}</a></li>)}
        <li><a href={CV.url} download={CV.filename} className="link">CV</a></li>
        <li><a href="#top" className="link">Back to top</a></li>
      </ul>
    </div>
  </section>
);

export default Contact;
