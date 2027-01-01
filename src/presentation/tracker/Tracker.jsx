/** The travelling bounding box and its label. */
import { useController } from "../core/useController.js";
import TrackerController from "./TrackerController.js";

const Tracker = () => {
  const tracker = useController(TrackerController);

  return (
    <div ref={tracker.attach} className="tracker box-tone" aria-hidden="true">
      <i /><i /><i /><i />
      <span data-part="label" className="tracker-label" />
    </div>
  );
};

export default Tracker;
