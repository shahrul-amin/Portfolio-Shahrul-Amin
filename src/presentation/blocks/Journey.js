/** The order in which the blocks build things, read from the page. The scroll position says between which two stations they are, and how far along. */
import FormLibrary from "./forms/FormLibrary.js";
import ModelStation from "./stations/ModelStation.js";
import PictureStation from "./stations/PictureStation.js";
import PortraitStation from "./stations/PortraitStation.js";

export default class Journey {
  static #SELECTOR = "[data-form], [data-picture]";
  static #FAR = 0.2;

  #viewport;
  #library = new FormLibrary();
  #stations = new Map();

  constructor(viewport) {
    this.#viewport = viewport;
  }

  find() {
    const stations = this.#readStations();
    const shares = stations.map((station, index) => (index ? station.measureArrival(this.#viewport) : 1));
    const reached = shares.findLastIndex((share) => share > 0);
    const next = Math.max(1, reached);
    const from = stations[next - 1];
    const to = stations[next];
    const share = reached ? shares[reached] : 0;
    const isFar = this.#isFar(from, to);

    stations.forEach((station, index) => {
      const isBuilt = index === reached && (share === 1 || reached === 0);
      station.show(isBuilt || (isFar && index < next));
    });
    return { from, to, share, isFar };
  }

  release() {
    this.#stations.forEach((station) => station.release());
    this.#stations.clear();
  }

  #isFar(from, to) {
    return this.#viewport.smallScreen.matches && to.subject.y - from.subject.bottom > this.#viewport.height * Journey.#FAR;
  }

  #readStations() {
    const elements = [...document.querySelectorAll(Journey.#SELECTOR)];
    const stations = new Map(elements.map((element) => [element, this.#stations.get(element) ?? this.#create(element)]));
    this.#stations.forEach((station, element) => stations.has(element) || station.release());
    this.#stations = stations;
    return [...stations.values()].filter(({ isOnPage }) => isOnPage);
  }

  #create(element) {
    const { form, picture } = element.dataset;
    if (form) return new ModelStation(element, this.#library.get(form));
    return picture === "portrait" ? new PortraitStation(element) : new PictureStation(element);
  }
}
