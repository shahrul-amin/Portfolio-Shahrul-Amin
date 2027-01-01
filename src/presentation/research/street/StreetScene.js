/** The 3D street: a city block with traffic and people, seen by a camera that rises like a drone. */
import { DirectionalLight, HemisphereLight, PCFShadowMap } from "three";
import Stage from "../../three/Stage.js";
import Actor from "./Actor.js";
import { ACTORS } from "./actors.js";
import CityBlock from "./CityBlock.js";
import DroneCamera from "./DroneCamera.js";
import ModelFactory from "./ModelFactory.js";
import ModelKit from "./ModelKit.js";

export default class StreetScene {
  static #FOV = 24;
  static #SCALES = { road: 1.15, path: 1.3 };

  #stage;
  #actors;
  #drone;

  constructor(host) {
    this.#stage = new Stage(host, { fov: StreetScene.#FOV });
    const kit = new ModelKit();
    const factory = new ModelFactory(kit);
    const block = new CityBlock(kit);
    const routes = { road: block.road, path: block.path };

    this.#stage.scene.add(block.model, ...this.#createLights());
    this.#actors = ACTORS.map((actor) => {
      const model = factory.create(actor.model);
      model.scale.setScalar(StreetScene.#SCALES[actor.route]);
      this.#stage.scene.add(model);
      return new Actor({ ...actor, model, route: routes[actor.route] });
    });
    this.#drone = new DroneCamera(this.#stage.camera, block.corners);
    this.#stage.renderer.shadowMap.enabled = true;
    this.#stage.renderer.shadowMap.type = PCFShadowMap;
  }

  get canvas() {
    return this.#stage.canvas;
  }

  update(elapsed, { isPaused, ...view }) {
    this.#stage.fit();
    if (!isPaused) this.#actors.forEach((actor) => actor.move(elapsed / 1000));
    this.#drone.update(isPaused ? Infinity : elapsed, view);
    this.#stage.render();
  }

  measureActors() {
    const { camera, width, height } = this.#stage;
    return this.#actors.map((actor) => actor.measure(camera, width, height));
  }

  dispose() {
    this.#stage.dispose();
  }

  #createLights() {
    const sun = new DirectionalLight("#fff8ea", 1.75);
    sun.position.set(-9, 15, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1536, 1536);
    sun.shadow.normalBias = 0.04;
    Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 12, bottom: -12, near: 1, far: 40 });
    return [sun, new HemisphereLight("#d3dcff", "#a9b9ff", 2.3)];
  }
}
