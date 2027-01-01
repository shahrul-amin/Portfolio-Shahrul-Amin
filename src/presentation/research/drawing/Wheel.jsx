/** One wheel, standing on the road. */
import { INK, PAPER } from "./palette.js";

const ROAD_Y = 410;

const Wheel = ({ x, r }) => (
  <>
    <circle cx={x} cy={ROAD_Y - r} r={r} fill={INK} />
    <circle cx={x} cy={ROAD_Y - r} r={r * 0.42} fill={PAPER} />
  </>
);

export default Wheel;
