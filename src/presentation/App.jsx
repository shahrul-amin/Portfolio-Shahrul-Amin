/** The page: header, sections in order, and the things that move over them: the 3D object, the tracker box and the mouse effect. */
import About from "./about/About.jsx";
import Contact from "./contact/Contact.jsx";
import Companion from "./companion/Companion.jsx";
import { useController } from "./core/useController.js";
import { useServices } from "./core/useServices.js";
import { useStore } from "./core/useStore.js";
import Cursor from "./cursor/Cursor.jsx";
import Header from "./header/Header.jsx";
import Hero from "./hero/Hero.jsx";
import NavigationController from "./navigation/NavigationController.js";
import Research from "./research/Research.jsx";
import Tools from "./tools/Tools.jsx";
import Tracker from "./tracker/Tracker.jsx";
import Work from "./work/Work.jsx";

const App = () => {
  const navigation = useController(NavigationController);
  const { viewport } = useServices();
  const hasMouse = useStore(viewport.finePointer);

  return (
    <div ref={navigation.attach}>
      <a href="#about" className="skip btn on-paper">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Research />
        <Work />
        <Tools />
        <Contact />
      </main>
      <Companion />
      <Tracker />
      {hasMouse && <Cursor />}
    </div>
  );
};

export default App;
