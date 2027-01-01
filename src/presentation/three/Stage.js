/** One WebGL canvas inside a host element, with its renderer, scene and camera. It keeps the size of the host and cleans up after itself. Without a graphics card it draws fewer pixels. */
import { PerspectiveCamera, Scene, WebGLRenderer } from "three";

export default class Stage {
  static #SOFTWARE = /swiftshader|llvmpipe|software|basic render/i;
  static #MAX_PIXEL_RATIO = 2;
  static #MAX_PIXELS = 4_000_000;
  static #isSoftware = null;

  scene = new Scene();
  width = 0;
  height = 0;

  #host;

  constructor(host, { fov }) {
    const canvas = document.createElement("canvas");
    Stage.#isSoftware ??= Stage.#checkSoftware();
    const context = canvas.getContext("webgl2", { alpha: true, antialias: !Stage.#isSoftware });
    if (!context) throw new Error("WebGL is not available");

    this.#host = host;
    this.canvas = canvas;
    this.camera = new PerspectiveCamera(fov, 1, 1, 100);
    this.renderer = new WebGLRenderer({ canvas, context });
    host.append(canvas);
  }

  static #checkSoftware() {
    const context = document.createElement("canvas").getContext("webgl2");
    const details = context?.getExtension("WEBGL_debug_renderer_info");
    const name = details ? context.getParameter(details.UNMASKED_RENDERER_WEBGL) : "";
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return Stage.#SOFTWARE.test(name);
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, Stage.#isSoftware ? 1 : Stage.#MAX_PIXEL_RATIO, share));
    this.renderer.setSize(width, height, false);
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    return true;
  }

  matchPixels(centerX, centerY, left = 0) {
    const { camera, width, height } = this;
    const distance = height / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.near = distance / 10;
    camera.far = distance * 3;
    camera.position.set(centerX, -centerY, distance);
    camera.setViewOffset(width, height, width / 2 - centerX + left, height / 2 - centerY, width, height);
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
