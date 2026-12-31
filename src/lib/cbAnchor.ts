// Ancla al formulario de Custom Builds: la usan los tres botones de la página y la sección del formulario.
import type { MouseEvent } from "react";

export const ESTIMATE_SECTION_ID = "estimate";
export const ESTIMATE_HEADING_ID = "estimate-heading";

/** Ancla interceptada: scroll al formulario y foco en su encabezado, sin tocar el historial. */
export function goToEstimate(e: MouseEvent) {
  e.preventDefault();
  const section = document.getElementById(ESTIMATE_SECTION_ID);
  if (!section) return;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  document.getElementById(ESTIMATE_HEADING_ID)?.focus({ preventScroll: true });
}
