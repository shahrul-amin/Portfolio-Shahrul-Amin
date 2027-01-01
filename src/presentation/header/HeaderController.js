/** Knows whether the hero has scrolled away and which section is being read. */
import Store from "../../application/Store.js";
import FrameController from "../core/FrameController.js";

export default class HeaderController extends FrameController {
  static #READING_LINE = { rootMargin: "-42% 0px -57% 0px" };

  isPastHero = new Store(false);
  currentSection = new Store(null);

  #viewport;
  #hero;

  constructor({ frameLoop, viewport }) {
    super(frameLoop);
    this.#viewport = viewport;
  }

  onAttach() {
    this.#hero = document.getElementById("top");
    this.#watchSections();
    super.onAttach();
  }

  update() {
    this.isPastHero.set(this.#hero.getBoundingClientRect().bottom <= this.#viewport.headerHeight);
  }

  #watchSections() {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries.find(({ isIntersecting }) => isIntersecting);
      if (entry) this.currentSection.set(entry.target.id);
    }, HeaderController.#READING_LINE);

    document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
    this.onCleanup(() => observer.disconnect());
  }
}
