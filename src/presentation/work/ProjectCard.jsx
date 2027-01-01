/** One project card: title, summary, tools, link and screenshot. */
import { BOX_TONES } from "../tracker/boxTones.js";

const SURFACES = { blue: "blue", yellow: "taxi", pale: "pale", black: "ink" };

const ProjectCard = ({ project, arrival }) => {
  const { title, summary, builtWith, kind, image, link } = project;
  const surface = SURFACES[project.cardColor] ?? "pale";

  return (
    <article className={`card on-${surface}`} data-tone={BOX_TONES[surface]}>
      <div className="card-text">
        <h3 className="card-title" data-track={kind}>{title}</h3>
        <p>{summary}</p>
        {builtWith && <p><strong>Built with</strong> {builtWith}</p>}
        <a href={link} className="btn">View {title} on GitHub</a>
      </div>

      <img src={image} alt={`Screenshot of ${title}`} loading="lazy" data-picture="screenshot" data-arrive={arrival} />
      <div className="card-dim" />
    </article>
  );
};

export default ProjectCard;
