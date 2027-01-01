/** The bus in the street drawing. */
import { INK, PALE, TAXI } from "./palette.js";
import Wheel from "./Wheel.jsx";

const WINDOWS = [256, 300, 344, 388];

const Bus = () => (
  <>
    <rect x="244" y="252" width="222" height="136" fill={INK} />
    {WINDOWS.map((x) => <rect key={x} x={x} y="268" width="34" height="40" fill={PALE} />)}
    <rect x="432" y="268" width="26" height="92" fill={PALE} />
    <rect x="244" y="324" width="180" height="8" fill={TAXI} />
    <Wheel x={290} r={20} />
    <Wheel x={408} r={20} />
  </>
);

export default Bus;
