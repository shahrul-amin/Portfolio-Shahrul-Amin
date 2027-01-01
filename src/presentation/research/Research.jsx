/** The Research section: three steps, the links to the paper, and the drawing that changes with each step. */
import { PAPER, STEPS } from "../../content/research.js";
import CompanionSpot from "../companion/CompanionSpot.jsx";
import { useController } from "../core/useController.js";
import { useServices } from "../core/useServices.js";
import { useStore } from "../core/useStore.js";
import { BOX_TONES } from "../tracker/boxTones.js";
import ResearchController from "./ResearchController.js";
import StreetFigure from "./StreetFigure.jsx";

const Research = () => {
  const research = useController(ResearchController);
  const { viewport } = useServices();
  const step = useStore(research.step);
  const isUnpinned = useStore(viewport.unpinned);

  return (
    <section
      id="research"
      ref={research.attach}
      tabIndex={-1}
      className="research on-pale"
      data-tone={BOX_TONES.pale}
      aria-labelledby="research-heading"
    >
      <div className="research-pin wrap">
        <CompanionSpot form="drone" className="spot-research" />
        <h2 id="research-heading" className="type-section" data-track="Published research">
          Learn new things, keep the old ones
        </h2>

        <div className="research-grid">
          <div>
            <ol className="research-steps">
              {STEPS.map(({ title, text }, index) => (
                <li key={title} className={`step ${index === step ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="step-title"
                    aria-expanded={isUnpinned || index === step}
                    aria-controls={`step-${index}`}
                    aria-current={index === step ? "step" : undefined}
                    onClick={() => research.open(index)}
                  >
                    {title}
                  </button>
                  <div id={`step-${index}`} className="step-body"><p>{text}</p></div>
                </li>
              ))}
            </ol>

            <div className="research-links">
              <a href={PAPER.url} className="link">Read the IEEE paper</a>
              <a href={PAPER.codeUrl} className="link">See the code</a>
            </div>
            <p className="research-paper">{PAPER.citation}</p>
          </div>

          <StreetFigure step={step} />
        </div>
      </div>
    </section>
  );
};

export default Research;
