/** The picture of the idea behind the paper: a 3D street, or the flat drawing until it is ready. */
import { useController } from "../core/useController.js";
import { useStore } from "../core/useStore.js";
import StreetDrawing from "./drawing/StreetDrawing.jsx";
import ActorBoxes from "./street/ActorBoxes.jsx";
import StreetController from "./street/StreetController.js";

const DESCRIPTIONS = [
  "A street with vehicles and people. Boxes mark the vehicles.",
  "The same street. Boxes mark the people. The vehicles now have question marks.",
  "The same street. Boxes mark everything: the vehicles and the people.",
];

const StreetFigure = ({ step }) => {
  const street = useController(StreetController);
  const isReady = useStore(street.isReady);

  return (
    <figure className="scene">
      <div
        ref={street.attach}
        className={`scene-view ${isReady ? "is-3d" : ""}`}
        data-picture="street"
        data-mark="research-heading"
        data-arrive="1 0.34"
        role="img"
        aria-label={DESCRIPTIONS[step]}
      >
        <StreetDrawing step={step} />
        <div data-part="stage" className="scene-stage" />
        <ActorBoxes step={step} />
      </div>
    </figure>
  );
};

export default StreetFigure;
