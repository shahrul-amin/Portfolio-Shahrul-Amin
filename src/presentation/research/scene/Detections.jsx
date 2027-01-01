/** What the detector finds at each step: boxes for the classes it knows, question marks for the ones it forgot. */
import LabelledBox from "./LabelledBox.jsx";
import { INK } from "./palette.js";

const layer = (isVisible) => `scene-state ${isVisible ? "is-on" : ""}`;

const QuestionMark = ({ x, y }) => (
  <text x={x} y={y} textAnchor="middle" className="scene-unknown" fill={INK}>?</text>
);

const Detections = ({ step }) => (
  <>
    <g className={layer(step !== 1)}>
      <LabelledBox x={24} y={274} w={196} h={140} label="car" labelWidth={60} />
      <LabelledBox x={234} y={242} w={242} h={172} label="bus" labelWidth={62} />
    </g>
    <g className={layer(step === 1)}>
      <QuestionMark x={122} y={262} />
      <QuestionMark x={355} y={236} />
    </g>
    <g className={layer(step !== 0)}>
      <LabelledBox x={504} y={262} w={60} h={152} label="person" labelWidth={102} />
      <LabelledBox x={610} y={280} w={78} h={134} label="person" labelWidth={102} />
    </g>
  </>
);

export default Detections;
