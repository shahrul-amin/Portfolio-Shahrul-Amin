/** Builds every shared object once and connects them. This is the only place that knows all the layers. */
import ClipboardStore from "./application/ClipboardStore.js";
import ContactFormStore from "./application/ContactFormStore.js";
import ContentStore from "./application/ContentStore.js";
import { FORM_URL } from "./content/profile.js";
import { PROJECTS } from "./content/projects.js";
import { SKILLS } from "./content/skills.js";
import Project from "./domain/Project.js";
import SkillGroup from "./domain/SkillGroup.js";
import ApiClient from "./infrastructure/api/ApiClient.js";
import FormGateway from "./infrastructure/api/FormGateway.js";
import ProjectRepository from "./infrastructure/api/ProjectRepository.js";
import SkillRepository from "./infrastructure/api/SkillRepository.js";
import FrameLoop from "./infrastructure/browser/FrameLoop.js";
import PageScroller from "./infrastructure/browser/PageScroller.js";
import Viewport from "./infrastructure/browser/Viewport.js";
import TrackerFocus from "./presentation/tracker/TrackerFocus.js";

export default class AppServices {
  constructor() {
    const api = new ApiClient("/api");

    this.viewport = new Viewport();
    this.frameLoop = new FrameLoop();
    this.scroller = new PageScroller({ frameLoop: this.frameLoop, viewport: this.viewport });
    this.trackerFocus = new TrackerFocus();
    this.contactForm = new ContactFormStore(new FormGateway(FORM_URL));
    this.clipboard = new ClipboardStore(navigator.clipboard);
    this.projects = new ContentStore({
      repository: new ProjectRepository(api),
      fallback: Project.fromList(PROJECTS),
    });
    this.skillGroups = new ContentStore({
      repository: new SkillRepository(api),
      fallback: SkillGroup.fromRecords(SKILLS),
    });
  }

  start() {
    this.scroller.start();
    this.projects.load();
    this.skillGroups.load();
  }
}
