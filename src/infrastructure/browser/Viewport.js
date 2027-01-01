/** The size and scroll position of the window, and the conditions that change how the page behaves. */
import MediaQuery from "./MediaQuery.js";

export default class Viewport {
  reducedMotion = new MediaQuery("(prefers-reduced-motion: reduce)");
  smallScreen = new MediaQuery("(max-width: 760px)");
  drawable = new MediaQuery("(hover: hover) and (pointer: fine) and (min-width: 761px)");
  unpinned = new MediaQuery("(max-height: 560px), (prefers-reduced-motion: reduce)");
  unstacked = new MediaQuery("(max-width: 760px), (max-height: 560px), (prefers-reduced-motion: reduce)");

  get width() {
    return window.innerWidth;
  }

  get height() {
    return window.innerHeight;
  }

  get scrollY() {
    return window.scrollY;
  }

  get headerHeight() {
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header"));
  }
}
