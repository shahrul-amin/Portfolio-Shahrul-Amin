/** Reads a Store or a MediaQuery and renders the view again when it changes. */
import { useSyncExternalStore } from "react";

export const useStore = (store) => useSyncExternalStore(store.subscribe, store.getSnapshot);
