/** The first screen: name, one sentence, two links and the portrait. */
import { GITHUB } from "../../content/profile.js";
import { useController } from "../core/useController.js";
import { useServices } from "../core/useServices.js";
import { useStore } from "../core/useStore.js";
import DrawBox from "./DrawBox.jsx";
import HeroNameController from "./HeroNameController.js";

const Hero = () => {
  const heroName = useController(HeroNameController);
  const { viewport } = useServices();
  const canDraw = useStore(viewport.drawable);

  return (
    <section id="top" ref={heroName.attach} tabIndex={-1} className="hero on-taxi" data-tone="blue" aria-label="Introduction">
      <div className="hero-grid">
        <div className="hero-text">
          <h1 data-part="name" className="hero-name">
            <span>Shahrul </span>
            <span>Amin</span>
          </h1>

          <p className="hero-line">
            I&apos;m an AI engineer. I work on computer vision, LLMs and RAG, from training to deployment.
          </p>

          <div className="hero-actions">
            <a data-part="button" href="#work" className="btn">See the work</a>
            <a href={GITHUB} className="link">GitHub</a>
          </div>
        </div>

        <div className="hero-figure">
          <img
            data-part="portrait"
            src="/images/portrait.webp"
            width={999}
            height={1449}
            alt="Shahrul Amin in a black T-shirt"
            className="hero-portrait"
            fetchPriority="high"
            draggable={false}
            data-track="Shahrul, person"
            data-track-element=""
            data-track-pad="0"
          />
        </div>
      </div>

      {canDraw && <DrawBox />}
    </section>
  );
};

export default Hero;
