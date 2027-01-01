/** The page: header, sections in order, and the tracker box. */
import About from "./about/About.jsx";
import Contact from "./contact/Contact.jsx";
import { useController } from "./core/useController.js";
import Header from "./header/Header.jsx";
import Hero from "./hero/Hero.jsx";
import NavigationController from "./navigation/NavigationController.js";
import Research from "./research/Research.jsx";
import Tools from "./tools/Tools.jsx";
import Tracker from "./tracker/Tracker.jsx";
import Work from "./work/Work.jsx";

const App = () => {
  const navigation = useController(NavigationController);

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
      <Tracker />
    </div>
  );
};

export default App;
