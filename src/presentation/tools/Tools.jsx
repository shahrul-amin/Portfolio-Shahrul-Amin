/** The Tools section: every skill by group. Pointing at one shows what it is. */
import CompanionSpot from "../companion/CompanionSpot.jsx";
import { useController } from "../core/useController.js";
import { useServices } from "../core/useServices.js";
import { useStore } from "../core/useStore.js";
import { BOX_TONES } from "../tracker/boxTones.js";
import ToolPointerController from "./ToolPointerController.js";

const FORMS = {
  "AI and machine learning": "chip",
  "Computer vision": "camera",
  "Cloud and DevOps": "cloud",
  "Programming": "code",
};

const Tools = () => {
  const pointer = useController(ToolPointerController);
  const services = useServices();
  const skillGroups = useStore(services.skillGroups);

  return (
    <section id="tools" tabIndex={-1} className="section on-ink" data-tone={BOX_TONES.ink} aria-labelledby="tools-heading">
      <div className="wrap">
        <h2 id="tools-heading" className="type-section" data-track="Tools">What I build with</h2>

        <div ref={pointer.attach} className="tools">
          {skillGroups.map(({ name, skills }) => (
            <div key={name} className="tools-row">
              <h3 className="tools-group">{name}</h3>
              <CompanionSpot form={FORMS[name] ?? "cube"} className="spot-tools" />
              <ul className="tools-list">
                {skills.map(({ label, description }) => (
                  <li key={label} data-track={description} data-track-pad="6" data-track-on-point="">
                    {label}<span className="sr-only">, {description}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
