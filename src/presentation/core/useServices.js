/** Gives a view the shared services. */
import { useContext } from "react";
import { ServicesContext } from "./ServicesContext.js";

export const useServices = () => useContext(ServicesContext);
