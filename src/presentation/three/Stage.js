/** One WebGL canvas inside a host element, with its renderer, scene and camera. It keeps the size of the host and cleans up after itself. */
import { PerspectiveCamera, Scene, WebGLRenderer } from "three";

export default class Stage {
  static #CONTEXT = { alpha: true, antialias: true, failIfMajorPerformanceCaveat: true };
  static #SOFTWARE = /swiftshader|llvmpipe|software|basic render/i;
  static #MAX_PIXEL_RATIO = 2;
  static #MAX_PIXELS = 4_000_000;

  scene = new Scene();
  width = 0;
  height = 0;

  #host;

  constructor(host, { fov }) {
    const canvas = document.createElement("canvas");
    const context = this.#createContext(canvas);

    this.#host = host;
    this.canvas = canvas;
    this.camera = new PerspectiveCamera(fov, 1, 1, 100);
    this.renderer = new WebGLRenderer({ canvas, context });
    host.append(canvas);
  }

  #createContext(canvas) {
    const context = canvas.getContext("webgl2", Stage.#CONTEXT);
    if (!context) throw new Error("WebGL is not available");

    const details = context.getExtension("WEBGL_debug_renderer_info");
    const name = details ? context.getParameter(details.UNMASKED_RENDERER_WEBGL) : "";
    if (!Stage.#SOFTWARE.test(name)) return context;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    throw new Error("there is no graphics card to draw it");
  }

  get aspect() {
    return this.width / this.height;
  }

  fit() {
    const { clientWidth: width, clientHeight: height } = this.#host;
    if (width === this.width && height === this.height) return false;

    const share = Math.sqrt(Stage.#MAX_PIXELS / Math.max(1, width * height));
    this.width = width;
    this.height = height;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, Stage.#MAX_PIXEL_RATIO, share));
    this.renderer.setSize(width, height, false);
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    return true;
  }

  matchPixels(centerX, centerY) {
    const { camera, width, height } = this;
    const distance = height / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.near = distance / 10;
    camera.far = distance * 3;
    camera.position.set(centerX, -centerY, distance);
    camera.setViewOffset(width, height, width / 2 - centerX, height / 2 - centerY, width, height);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.scene.traverse(({ geometry, material }) => {
      geometry?.dispose();
      [material ?? []].flat().forEach((item) => {
        item.map?.dispose();
        item.dispose();
      });
    });
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }
}
