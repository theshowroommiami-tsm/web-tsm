// Formularios del sitio en Jotform (gobernanza-tsm TRD-052). Funciones puras: dirección del embebido y mensajes de alto.
import type { Attribution } from "../../shared/cb-attribution.ts";

export const JOTFORM_FORMS = {
  contact: "263627036382156",
  exoticRental: "263628000185149",
  customBuild: "263643586419165",
} as const;

const SITE = "https://showroommiami.com";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

/** Dirección del formulario con el origen de la visita en sus campos ocultos. Nunca lleva datos de la persona. */
export function jotformSrc(formId: string, attribution: Attribution | null, pathname: string): string {
  const url = new URL(`https://form.jotform.com/${formId}`);
  if (attribution?.click_id_tipo && attribution.click_id) url.searchParams.set(attribution.click_id_tipo, attribution.click_id);
  for (const k of UTM) {
    const v = attribution?.[k];
    if (v) url.searchParams.set(k, v);
  }
  url.searchParams.set("landing_page", SITE + (attribution?.aterrizaje || pathname));
  return url.toString();
}

/** Alto pedido por el formulario ("setHeight:<px>:<id>"), o null si el mensaje no es suyo o no es válido. */
export function jotformHeight(origin: string, data: unknown, formId: string): number | null {
  if (!isJotformOrigin(origin) || typeof data !== "string") return null;
  const [action, px, id] = data.split(":");
  if (action !== "setHeight" || id !== formId) return null;
  const height = Number(px);
  return Number.isFinite(height) && height >= 100 && height <= 6000 ? Math.ceil(height) : null;
}

/** true cuando Jotform avisa que recibió el envío de este formulario. */
export function jotformSubmitted(origin: string, data: unknown, formId: string): boolean {
  if (!isJotformOrigin(origin) || !data || typeof data !== "object") return false;
  const { action, formID } = data as Record<string, unknown>;
  return action === "submission-completed" && String(formID) === formId;
}

function isJotformOrigin(origin: string): boolean {
  try {
    const { protocol, hostname } = new URL(origin);
    return protocol === "https:" && (hostname === "jotform.com" || hostname.endsWith(".jotform.com"));
  } catch {
    return false;
  }
}
