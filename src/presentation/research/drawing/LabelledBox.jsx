/** A bounding box with its class name on top. */
import { BLUE, PAPER } from "./palette.js";

const LabelledBox = ({ x, y, w, h, label, labelWidth }) => (
  <>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={BLUE} strokeWidth={4} />
    <rect x={x - 2} y={y - 34} width={labelWidth} height={34} fill={BLUE} />
    <text x={x + 7} y={y - 9} fill={PAPER}>{label}</text>
  </>
);

export default LabelledBox;
