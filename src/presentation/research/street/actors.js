/** Everything that moves in the 3D street. `start` is the place on the route at the beginning, from 0 to 1, and `speed` is in metres per second. */
export const ACTORS = [
  { id: "taxi", model: "taxi", label: "car", route: "road", start: 0.04, speed: 1.5 },
  { id: "bus", model: "bus", label: "bus", route: "road", start: 0.3, speed: 1.5 },
  { id: "car", model: "car", label: "car", route: "road", start: 0.66, speed: 1.5 },
  { id: "walker-1", model: "man", label: "person", route: "path", start: 0.12, speed: 0.5 },
  { id: "walker-2", model: "woman", label: "person", route: "path", start: 0.52, speed: 0.42 },
  { id: "walker-3", model: "man", label: "person", route: "path", start: 0.8, speed: 0.46 },
];
