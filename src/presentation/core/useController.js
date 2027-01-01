/** Creates one controller for the life of a view and gives it the shared services. */
import { useState } from "react";
import { useServices } from "./useServices.js";

export const useController = (ControllerClass) => {
  const services = useServices();
  const [controller] = useState(() => new ControllerClass(services));
  return controller;
};
