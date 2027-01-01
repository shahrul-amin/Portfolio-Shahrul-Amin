/** The full-screen menu for small screens. */
import { CV } from "../../content/profile.js";
import { SECTIONS } from "../../content/sections.js";

const Menu = ({ controller }) => (
  <dialog ref={controller.attach} className="menu on-taxi" aria-label="Menu">
    <div className="menu-top">
      <button type="button" className="btn" onClick={controller.close}>Close</button>
    </div>

    <nav className="menu-links" aria-label="Main">
      {SECTIONS.map(({ id, label }) => (
        <a key={id} href={`#${id}`} onClick={controller.close}>{label}</a>
      ))}
      <a href={CV.url} download={CV.filename} onClick={controller.close}>CV</a>
    </nav>
  </dialog>
);

export default Menu;
