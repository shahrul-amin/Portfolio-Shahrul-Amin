/** The drawing game on top of the hero: the drawn box, the real box, and the invitation or the result. */
import { useController } from "../core/useController.js";
import { useStore } from "../core/useStore.js";
import DrawBoxController from "./DrawBoxController.js";

const DrawBox = () => {
  const game = useController(DrawBoxController);
  const message = useStore(game.message);

  return (
    <div ref={game.attach}>
      <div data-part="drawn" className="draw-box" />
      <div data-part="truth" className="draw-truth" />
      <div className="hero-invite">
        <div className="wrap-hero">
          {!message && <p>Be the detector: drag a box around my face.</p>}
          <output>{message}</output>
        </div>
      </div>
    </div>
  );
};

export default DrawBox;
