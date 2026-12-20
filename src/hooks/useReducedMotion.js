import { useSyncExternalStore } from "react";

const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(callback) {
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

export default function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => preference.matches);
}
