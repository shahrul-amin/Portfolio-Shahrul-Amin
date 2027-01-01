/** The Work section: a stack of project cards. */
import { useController } from "../core/useController.js";
import { useServices } from "../core/useServices.js";
import { useStore } from "../core/useStore.js";
import { BOX_TONES } from "../tracker/boxTones.js";
import CardStackController from "./CardStackController.js";
import ProjectCard from "./ProjectCard.jsx";

const Work = () => {
  const cardStack = useController(CardStackController);
  const services = useServices();
  const projects = useStore(services.projects);

  return (
    <section id="work" tabIndex={-1} className="section on-paper" data-tone={BOX_TONES.paper} aria-labelledby="work-heading">
      <div className="wrap">
        <h2 id="work-heading" className="type-section work-heading" data-track="Projects">More things I&apos;ve built</h2>

        <ul ref={cardStack.attach} className="cards">
          {projects.map((project, index) => (
            <li key={project.link}><ProjectCard project={project} arrival={index ? "1 0.62" : "1.65 0.72"} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Work;
