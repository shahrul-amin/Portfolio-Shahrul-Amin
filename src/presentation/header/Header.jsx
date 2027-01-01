/** The fixed header: name, section links, CV button, and the menu button on small screens. */
import { CV } from "../../content/profile.js";
import { SECTIONS } from "../../content/sections.js";
import { useController } from "../core/useController.js";
import { useStore } from "../core/useStore.js";
import HeaderController from "./HeaderController.js";
import Menu from "./Menu.jsx";
import MenuController from "./MenuController.js";

const Header = () => {
  const header = useController(HeaderController);
  const menu = useController(MenuController);
  const isPastHero = useStore(header.isPastHero);
  const currentSection = useStore(header.currentSection);

  return (
    <>
      <header ref={header.attach} className={`header ${isPastHero ? "on-paper" : "on-taxi"}`}>
        <div className="wrap header-row">
          <a href="#top" className="header-name" style={{ visibility: isPastHero ? "visible" : "hidden" }}>
            Shahrul Amin
          </a>

          <nav className="header-nav" aria-label="Main">
            {SECTIONS.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={isPastHero && currentSection === id ? "true" : undefined}>
                {label}
              </a>
            ))}
          </nav>

          <a href={CV.url} download={CV.filename} className="btn">CV</a>

          <button type="button" className="btn header-menu" aria-haspopup="dialog" onClick={menu.open}>
            Menu
          </button>
        </div>
      </header>

      <Menu controller={menu} />
    </>
  );
};

export default Header;
