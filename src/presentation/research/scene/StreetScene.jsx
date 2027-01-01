/** A flat drawing of the idea behind the paper. The boxes change with each step. */
import Buildings from "./Buildings.jsx";
import Bus from "./Bus.jsx";
import Detections from "./Detections.jsx";
import { INK } from "./palette.js";
import People from "./People.jsx";
import Taxi from "./Taxi.jsx";

const DESCRIPTIONS = [
  "A street with a taxi, a bus and two people. Boxes mark the taxi and the bus.",
  "The same street. Boxes mark the two people. The taxi and the bus now have question marks.",
  "The same street. Boxes mark all four: the taxi, the bus and both people.",
];

const StreetScene = ({ step }) => (
  <figure className="scene">
    <svg viewBox="0 0 720 420" role="img" aria-label={DESCRIPTIONS[step]}>
      <Buildings />
      <rect x="0" y="410" width="720" height="8" fill={INK} />
      <Taxi />
      <Bus />
      <People />
      <Detections step={step} />
    </svg>
    <figcaption>A simplified drawing of the idea, not model output.</figcaption>
  </figure>
);

export default StreetScene;
