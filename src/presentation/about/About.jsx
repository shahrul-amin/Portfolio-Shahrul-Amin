/** The About section: a large statement and three short paragraphs, with the 3D eye next to them. */
import { FOCUS_AREAS, STATEMENT } from "../../content/about.js";
import Spot from "../blocks/Spot.jsx";
import { useController } from "../core/useController.js";
import { BOX_TONES } from "../tracker/boxTones.js";
import StatementController from "./StatementController.js";

const About = () => {
  const statement = useController(StatementController);

  return (
    <section id="about" tabIndex={-1} className="section on-paper" data-tone={BOX_TONES.paper} aria-label="About">
      <div className="wrap lanes">
        <div>
          <h2 ref={statement.attach} className="statement" data-track="About me">
            {STATEMENT.split(" ").map((word, index) => <span key={index}>{word} </span>)}
          </h2>

          <div className="about-areas">
            {FOCUS_AREAS.map(({ title, text }) => (
              <div key={title}>
                <h3 className="type-sub">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <p className="about-close">More than 15 projects and over a year of work experience.</p>
        </div>

        <div className="lane"><Spot still="eye" data-form="eye" data-arrive="1.35 0.72" /></div>
      </div>
    </section>
  );
};

export default About;
