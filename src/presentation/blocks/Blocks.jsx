/** The layer where the blocks are drawn. The same blocks build the portrait, the 3D objects, the street, the screenshots and the letter. */
import { useController } from "../core/useController.js";
import BlocksController from "./BlocksController.js";

const Blocks = () => {
  const blocks = useController(BlocksController);
  return <div ref={blocks.attach} className="blocks" aria-hidden="true" />;
};

export default Blocks;
