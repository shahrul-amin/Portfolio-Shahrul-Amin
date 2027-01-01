/** The layer over the hero where the 3D portrait is drawn. */
import { useController } from "../../core/useController.js";
import PortraitController from "./PortraitController.js";

const PortraitStage = () => {
  const portrait = useController(PortraitController);
  return <div ref={portrait.attach} className="portrait-stage" aria-hidden="true" />;
};

export default PortraitStage;
