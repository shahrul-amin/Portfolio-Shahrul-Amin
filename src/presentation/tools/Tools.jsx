/** The Tools section: every skill by group, with a 3D object for the group being read. Pointing at a skill shows what it is. */
import Spot from "../blocks/Spot.jsx";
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

const chooseForm = (group) => FORMS[group?.name] ?? "cube";

const Tools = () => {
  const pointer = useController(ToolPointerController);
  const services = useServices();
  const skillGroups = useStore(services.skillGroups);

  return (
    <section id="tools" tabIndex={-1} className="section on-ink" data-tone={BOX_TONES.ink} aria-labelledby="tools-heading">
      <div className="wrap lanes">
        <h2 id="tools-heading" className="type-section" data-track="Tools">What I build with</h2>

        <div className="lane"><Spot still="chip" id="tools-object" data-form={chooseForm(skillGroups[0])} data-arrive="1.4 0.72" /></div>

        <div ref={pointer.attach} className="tools">
          {skillGroups.map(({ name, skills }, index) => (
            <div
              key={name}
              className="tools-row"
              data-form={index ? chooseForm(skillGroups[index]) : undefined}
              data-place="tools-object"
              data-arrive="0.9 0.68"
            >
              <h3 className="tools-group">{name}</h3>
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
