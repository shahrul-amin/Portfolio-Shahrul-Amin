/** The flat drawing of the street, shown when 3D is not available. The boxes change with each step. */
import Buildings from "./Buildings.jsx";
import Bus from "./Bus.jsx";
import Detections from "./Detections.jsx";
import { INK } from "./palette.js";
import People from "./People.jsx";
import Taxi from "./Taxi.jsx";

const StreetDrawing = ({ step }) => (
  <svg viewBox="0 0 720 420" aria-hidden="true">
    <Buildings />
    <rect x="0" y="410" width="720" height="8" fill={INK} />
    <Taxi />
    <Bus />
    <People />
    <Detections step={step} />
  </svg>
);

export default StreetDrawing;
