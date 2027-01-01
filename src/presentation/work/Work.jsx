/** The Work section: a stack of project cards. */
import CompanionSpot from "../companion/CompanionSpot.jsx";
import { useController } from "../core/useController.js";
import { useServices } from "../core/useServices.js";
import { useStore } from "../core/useStore.js";
import { BOX_TONES } from "../tracker/boxTones.js";
import CardStackController from "./CardStackController.js";
import ProjectCard from "./ProjectCard.jsx";

const FORMS = { "AutoLoan": "phone", "Datagent": "chart", "Vehicle counting": "car", "Incremental learning": "layers" };

const Work = () => {
  const cardStack = useController(CardStackController);
  const services = useServices();
  const projects = useStore(services.projects);

  return (
    <section id="work" tabIndex={-1} className="section on-paper" data-tone={BOX_TONES.paper} aria-labelledby="work-heading">
      <div className="wrap">
        <h2 id="work-heading" className="type-section" data-track="Projects">More things I&apos;ve built</h2>

        <ul ref={cardStack.attach} className="cards">
          {projects.map((project) => (
            <li key={project.link}>
              <ProjectCard project={project} />
              <CompanionSpot form={FORMS[project.title] ?? "cube"} className="spot-card" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Work;
