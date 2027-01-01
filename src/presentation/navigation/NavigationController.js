/** Handles links to a section: scrolls there, moves focus to it and updates the address so it can be shared. */
import Controller from "../core/Controller.js";

export default class NavigationController extends Controller {
  #scroller;

  constructor({ scroller }) {
    super();
    this.#scroller = scroller;
  }

  onAttach() {
    this.listen(this.element, "click", this.#handleClick);
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }

  goTo(id) {
    const section = document.getElementById(id);
    if (!section) return;

    this.#scroller.scrollTo(section.getBoundingClientRect().top + window.scrollY);
    section.focus({ preventScroll: true });
    history.pushState(null, "", `#${id}`);
  }

  #handleClick = (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    requestAnimationFrame(() => this.goTo(link.hash.slice(1)));
  };
}
