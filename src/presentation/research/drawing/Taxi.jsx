/** The taxi in the street drawing. */
import { INK, TAXI } from "./palette.js";
import Wheel from "./Wheel.jsx";

const Taxi = () => (
  <>
    <path d="M62 338 L84 296 H152 L180 338 Z" fill={TAXI} />
    <path d="M78 336 L94 306 H114 V336 Z M122 306 H147 L166 336 H122 Z" fill={INK} />
    <rect x="102" y="284" width="32" height="12" fill={INK} />
    <path d="M34 346 Q34 336 44 336 H188 Q208 338 210 356 V392 H34 Z" fill={TAXI} />
    {Array.from({ length: 11 }, (_, index) => (
      <rect key={index} x={40 + index * 15} y={356 + (index % 2) * 7} width="8" height="7" fill={INK} />
    ))}
    <Wheel x={74} r={18} />
    <Wheel x={170} r={18} />
  </>
);

export default Taxi;
