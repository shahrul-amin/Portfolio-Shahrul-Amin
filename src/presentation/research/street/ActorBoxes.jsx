/** The detection boxes over the 3D street. The first step knows vehicles only, the second knows people only, and the last knows both. */
import { ACTORS } from "./actors.js";

const findState = (label, step) => {
  const isNewClass = label === "person";
  if (step === 2 || isNewClass === (step === 1)) return "found";
  return isNewClass ? "unknown" : "forgotten";
};

const ActorBoxes = ({ step }) => (
  <div className="actor-boxes" aria-hidden="true">
    {ACTORS.map(({ id, label }) => (
      <div key={id} data-actor={id} className={`actor-box is-${findState(label, step)}`}>
        <span>{label}</span>
        <b>?</b>
      </div>
    ))}
  </div>
);

export default ActorBoxes;
