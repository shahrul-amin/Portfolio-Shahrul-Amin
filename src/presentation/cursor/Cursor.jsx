/** The mouse effect: four brackets that lock onto what the mouse points at, and a trail of pixels. */
import { useController } from "../core/useController.js";
import CursorController from "./CursorController.js";

const Cursor = () => {
  const cursor = useController(CursorController);

  return (
    <div ref={cursor.attach} className="cursor" aria-hidden="true">
      <div data-part="pixels" />
      <div data-part="frame" className="cursor-frame box-tone"><i /><i /><i /><i /></div>
    </div>
  );
};

export default Cursor;
