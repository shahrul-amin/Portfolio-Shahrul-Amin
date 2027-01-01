/** Starts the app: creates the services, then renders the page with them. */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "lenis/dist/lenis.css";
import AppServices from "./AppServices.js";
import App from "./presentation/App.jsx";
import { ServicesContext } from "./presentation/core/ServicesContext.js";
import "./presentation/styles/index.css";

const services = new AppServices();
services.start();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ServicesContext value={services}>
      <App />
    </ServicesContext>
  </StrictMode>,
);
