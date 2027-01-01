/** Base class for page behaviour. A view passes `attach` as a ref, and everything is undone when the element leaves the page. */
export default class Controller {
  #cleanups = [];

  element = null;

  attach = (element) => {
    this.element = element;
    this.onAttach();

    return () => {
      this.#cleanups.forEach((cleanup) => cleanup());
      this.#cleanups = [];
      this.element = null;
    };
  };

  onAttach() {}

  onCleanup(cleanup) {
    this.#cleanups.push(cleanup);
  }

  listen(target, type, handler) {
    target.addEventListener(type, handler);
    this.onCleanup(() => target.removeEventListener(type, handler));
  }

  part(name) {
    return this.element.querySelector(`[data-part="${name}"]`);
  }
}
