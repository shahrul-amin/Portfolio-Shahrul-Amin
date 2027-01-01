/** The layer where the travelling 3D object is drawn, and its dock in the page margin. */
import { useController } from "../core/useController.js";
import CompanionController from "./CompanionController.js";

const Companion = () => {
  const companion = useController(CompanionController);

  return (
    <div ref={companion.attach} className="companion" aria-hidden="true">
      <div data-part="dock" className="companion-dock" />
    </div>
  );
};

export default Companion;
