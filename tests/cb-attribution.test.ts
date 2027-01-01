// Origen de la visita (shared/cb-attribution.ts, src/lib/cbAttribution.ts): lo usan todos los formularios del sitio.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { currentAttribution, readAttribution } from "../src/lib/cbAttribution.ts";
import {
  ATTRIBUTION_KEY, ATTRIBUTION_TTL_MS, MAX_LEN, captureAttribution, loadAttribution, mergeAttribution, recordAttribution,
  sanitizeAttribution, saveAttribution, type Attribution,
} from "../shared/cb-attribution.ts";

const read = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

test("atribución: clasificación y precedencia", () => {
  const a = captureAttribution("?gclid=abc&utm_source=google&utm_medium=cpc", "/custom-builds", "https://www.google.com/", "showroommiami.com");
  assert.equal(a?.origen, "google_ads"); assert.equal(a?.click_id_tipo, "gclid"); assert.equal(a?.referrer, "www.google.com");
  assert.equal(captureAttribution("?utm_source=ig", "/", "", "showroommiami.com")?.origen, "utm");
  assert.equal(captureAttribution("?wbraid=w1", "/", "", "x.com")?.click_id_tipo, "wbraid");
  const ref = captureAttribution("", "/sales", "https://example.org/page?x=1", "showroommiami.com");
  assert.equal(ref?.origen, "referral"); assert.equal(ref?.referrer, "example.org"); assert.equal(ref?.aterrizaje, "/sales");
  assert.equal(captureAttribution("", "/", "", "showroommiami.com"), null);
  assert.equal(captureAttribution("", "/", "https://www.showroommiami.com/x", "showroommiami.com"), null);
});

test("atribución: 90 días", () => {
  const m = new Map<string, string>();
  const store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
  saveAttribution(store, { origen: "utm", utm_source: "ig" }, 1000);
  assert.equal(loadAttribution(store, 1000 + ATTRIBUTION_TTL_MS - 1)?.utm_source, "ig");
  assert.equal(loadAttribution(store, 1000 + ATTRIBUTION_TTL_MS + 1), null);
  assert.equal(m.size, 0);
});

const mem = () => {
  const m = new Map<string, string>();
  return { m, store: { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) } };
};
const GADS: Attribution = { origen: "google_ads", click_id_tipo: "gclid", click_id: "Cj0KCQ-lunes", utm_source: "google", aterrizaje: "/custom-builds" };
const UTM: Attribution = { origen: "utm", utm_source: "ig", utm_campaign: "spring", aterrizaje: "/custom-builds" };
const REF: Attribution = { origen: "referral", referrer: "www.google.com", aterrizaje: "/custom-builds" };
const stored = (m: Map<string, string>) => JSON.parse(m.get(ATTRIBUTION_KEY)!) as { savedAt: number; data: Attribution };

test("A9: loadAttribution reconstruye el objeto o devuelve null", () => {
  const put = (data: unknown, savedAt = 1000) => { const x = mem(); x.m.set(ATTRIBUTION_KEY, JSON.stringify({ savedAt, data })); return x.store; };
  // válida: solo claves conocidas (las extras se descartan)
  const conProto = { savedAt: 1000, data: { ...GADS, extra: "x" } };
  const px = mem();
  px.m.set(ATTRIBUTION_KEY, JSON.stringify(conProto).replace('"extra":"x"', '"extra":"x","__proto__":{"polluted":true},"constructor":"c"'));
  assert.ok(Object.prototype.hasOwnProperty.call(JSON.parse(px.m.get(ATTRIBUTION_KEY)!).data, "__proto__")); // la clave existe de verdad
  const cargada = loadAttribution(px.store, 2000);
  assert.deepEqual(cargada, GADS); // se descartan las claves ajenas, __proto__ y constructor incluidos
  assert.equal(Object.prototype.hasOwnProperty.call(cargada!, "__proto__"), false);
  assert.equal(({} as { polluted?: boolean }).polluted, undefined);
  assert.deepEqual(loadAttribution(put({ ...GADS, extra: "x" }), 2000), GADS);
  // un utm_term largo -> null
  const largo = put({ ...UTM, utm_term: "x".repeat(MAX_LEN.utm_term + 1) });
  assert.equal(loadAttribution(largo, 2000), null);
  // cada forma inválida
  const malas: unknown[] = [
    null, "texto", 42, [], {}, { origen: "otro", utm_source: "x" }, { origen: "unknown", referrer: "x.com" },
    { ...UTM, utm_source: 5 }, { ...UTM, utm_medium: ["a"] }, { ...UTM, utm_campaign: "c".repeat(MAX_LEN.utm_campaign + 1) },
    { ...REF, referrer: "r".repeat(MAX_LEN.referrer + 1) }, { ...REF, aterrizaje: "a".repeat(MAX_LEN.aterrizaje + 1) },
    { ...GADS, click_id_tipo: "fbclid" }, { ...GADS, click_id: "i".repeat(MAX_LEN.click_id + 1) },
    { ...GADS, click_id: undefined }, { origen: "google_ads", click_id: "solo-id" },
    { origen: "google_ads", utm_source: "x" }, { origen: "utm" }, { origen: "referral" },
  ];
  for (const bad of malas) {
    assert.equal(loadAttribution(put(bad), 2000), null, JSON.stringify(bad));
  }
  // JSON roto y fecha inválida
  const x = mem(); x.m.set(ATTRIBUTION_KEY, "{no es json");
  assert.equal(loadAttribution(x.store, 2000), null);
  assert.equal(loadAttribution(put(GADS, "ayer" as never), 2000), null);
  // un valor válido en el borde del largo se conserva
  const borde = { ...UTM, utm_term: "t".repeat(MAX_LEN.utm_term) };
  assert.equal(loadAttribution(put(borde), 2000)?.utm_term?.length, MAX_LEN.utm_term);
  assert.equal(sanitizeAttribution(REF)?.referrer, "www.google.com");
});

test("A9: una señal más débil no pisa una más fuerte vigente (google_ads 3, utm 2, referral 1)", () => {
  assert.equal(mergeAttribution(GADS, REF), GADS);
  assert.equal(mergeAttribution(GADS, UTM), GADS);
  assert.equal(mergeAttribution(UTM, REF), UTM);
  assert.equal(mergeAttribution(null, REF), REF);
  // igual o mayor rango: la nueva
  const otroGclid = { ...GADS, click_id: "Cj0KCQ-miercoles" };
  assert.equal(mergeAttribution(GADS, otroGclid), otroGclid);
  assert.equal(mergeAttribution(UTM, { ...UTM, utm_source: "tt" }).utm_source, "tt");
  assert.equal(mergeAttribution(REF, UTM), UTM);
  assert.equal(mergeAttribution(UTM, GADS), GADS);
  assert.equal(mergeAttribution(REF, { ...REF, referrer: "bing.com" }).referrer, "bing.com");
});

test("A9: recordAttribution guarda sin pisar lo más fuerte y renueva savedAt solo cuando reemplaza", () => {
  const t0 = 1_000_000;

  // gclid el lunes y referral de Google el miércoles: conserva el gclid y NO renueva savedAt
  let s = mem();
  assert.deepEqual(recordAttribution(s.store, GADS, t0), GADS);
  assert.deepEqual(recordAttribution(s.store, REF, t0 + 2 * 86_400_000), GADS); // devuelve lo guardado, reconstruido
  assert.deepEqual(stored(s.m), { savedAt: t0, data: GADS });

  // gclid y luego utm: conserva el gclid
  s = mem(); recordAttribution(s.store, GADS, t0);
  assert.deepEqual(recordAttribution(s.store, UTM, t0 + 1000), GADS);
  assert.equal(stored(s.m).data.click_id, "Cj0KCQ-lunes");

  // gclid y luego otro gclid: el nuevo, con savedAt renovado
  s = mem(); recordAttribution(s.store, GADS, t0);
  const otro = { ...GADS, click_id: "Cj0KCQ-miercoles" };
  assert.equal(recordAttribution(s.store, otro, t0 + 5000), otro);
  assert.deepEqual(stored(s.m), { savedAt: t0 + 5000, data: otro });

  // utm y luego referral: conserva utm
  s = mem(); recordAttribution(s.store, UTM, t0);
  assert.deepEqual(recordAttribution(s.store, REF, t0 + 1000), UTM);
  assert.equal(stored(s.m).savedAt, t0);

  // utm y luego otro utm: reemplaza y renueva
  s = mem(); recordAttribution(s.store, UTM, t0);
  const utm2 = { ...UTM, utm_source: "tt" };
  recordAttribution(s.store, utm2, t0 + 1000);
  assert.deepEqual(stored(s.m), { savedAt: t0 + 1000, data: utm2 });

  // referral y luego utm, y utm y luego gclid: sube
  s = mem(); recordAttribution(s.store, REF, t0);
  recordAttribution(s.store, UTM, t0 + 1);
  assert.equal(stored(s.m).data.origen, "utm");
  recordAttribution(s.store, GADS, t0 + 2);
  assert.equal(stored(s.m).data.origen, "google_ads");

  // referral y luego otro referral: reemplaza
  s = mem(); recordAttribution(s.store, REF, t0);
  recordAttribution(s.store, { ...REF, referrer: "bing.com" }, t0 + 1);
  assert.equal(stored(s.m).data.referrer, "bing.com");

  // el gclid vencido (más de 90 días) ya no protege: el referral nuevo lo reemplaza
  s = mem(); recordAttribution(s.store, GADS, t0);
  assert.equal(recordAttribution(s.store, REF, t0 + ATTRIBUTION_TTL_MS + 1), REF);
  assert.equal(stored(s.m).data.origen, "referral");

  // lo guardado era basura: no estorba, se reemplaza
  s = mem(); s.m.set(ATTRIBUTION_KEY, JSON.stringify({ savedAt: t0, data: { origen: "utm", utm_term: "x".repeat(500) } }));
  assert.equal(recordAttribution(s.store, REF, t0 + 1), REF);

  // almacenamiento que lanza: no revienta
  const roto = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); }, removeItem: () => {} };
  assert.doesNotThrow(() => recordAttribution(roto, REF, t0));
});

test("A9: la recarga completa con referrer externo en la misma sesión no pisa el gclid", () => {
  const s = mem();
  const t0 = 5_000_000;
  // aterrizaje desde el anuncio
  const landing = captureAttribution("?gclid=Cj0KCQ-abc&utm_source=google&utm_medium=cpc", "/custom-builds", "https://www.google.com/", "showroommiami.com")!;
  assert.equal(landing.origen, "google_ads");
  recordAttribution(s.store, landing, t0);
  // navegación interna (Link) borra la query; luego una recarga completa conserva el referrer de Google
  const reload = captureAttribution("", "/custom-builds", "https://www.google.com/", "showroommiami.com")!;
  assert.equal(reload.origen, "referral");
  assert.equal(recordAttribution(s.store, reload, t0 + 600_000).origen, "google_ads");
  assert.equal(loadAttribution(s.store, t0 + 600_001)?.click_id, "Cj0KCQ-abc");
  assert.equal(stored(s.m).savedAt, t0);
  // una visita sin ninguna señal sigue sin guardar nada
  assert.equal(captureAttribution("", "/", "", "showroommiami.com"), null);
});

test("A9: la atribución guardada se aplica con recordAttribution al aterrizar, no con saveAttribution directo", () => {
  const src = read("src/lib/cbAttribution.ts");
  assert.match(src, /recordAttribution\(window\.localStorage, a\)/);
  assert.doesNotMatch(src, /\bsaveAttribution\(/);
  // y saveAttribution sigue disponible para el almacenamiento puro
  const s = mem(); saveAttribution(s.store, UTM, 7);
  assert.equal(stored(s.m).savedAt, 7);
});

// ---- almacenamiento bloqueado

/** Lo que hace el navegador con los datos del sitio bloqueados: leer window.localStorage lanza. */
const securityError = () => new DOMException("The operation is insecure.", "SecurityError");
function withBlockedWindow<T>(fn: () => T): T {
  const had = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: { get localStorage(): Storage { throw securityError(); } },
  });
  try { return fn(); }
  finally { if (had) Object.defineProperty(globalThis, "window", had); else delete (globalThis as { window?: unknown }).window; }
}

test("atribución: con localStorage bloqueado, el solo acceso a window.localStorage lanza (la causa de la falla)", () => {
  withBlockedWindow(() => assert.throws(() => (window as Window).localStorage, { name: "SecurityError" }));
});

test("atribución: readAttribution devuelve null si resolver el almacenamiento lanza SecurityError", () => {
  assert.equal(readAttribution(() => { throw securityError(); }), null);
});

test("atribución: currentAttribution devuelve null con window.localStorage que lanza al leerse", () => {
  assert.equal(withBlockedWindow(() => currentAttribution()), null);
});

test("atribución: readAttribution sigue leyendo la atribución guardada cuando el almacenamiento sirve", () => {
  const m = new Map<string, string>();
  const store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
  assert.equal(readAttribution(() => store), null); // nada guardado
  saveAttribution(store, { origen: "utm", utm_source: "ig" }, Date.now());
  assert.equal(readAttribution(() => store)?.utm_source, "ig");
  // métodos que lanzan (ya estaba cubierto por loadAttribution): sigue null
  const broken = { getItem: () => { throw securityError(); }, setItem: () => {}, removeItem: () => {} };
  assert.equal(readAttribution(() => broken), null);
  assert.ok(m.has(ATTRIBUTION_KEY));
});
