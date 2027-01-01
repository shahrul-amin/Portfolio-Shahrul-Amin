/** Opens and closes the full-screen menu, and holds the page still while it is open. */
import Controller from "../core/Controller.js";

export default class MenuController extends Controller {
  #scroller;
  #smallScreen;

  constructor({ scroller, viewport }) {
    super();
    this.#scroller = scroller;
    this.#smallScreen = viewport.smallScreen;
  }

  onAttach() {
    this.listen(this.element, "close", () => this.#scroller.resume());
    this.onCleanup(this.#smallScreen.subscribe(this.close));
  }

  open = () => {
    this.element.showModal();
    this.#scroller.pause();
  };

  close = () => {
    this.element.close();
    this.#scroller.resume();
  };
}
