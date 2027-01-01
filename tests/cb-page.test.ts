// Página /custom-builds: textos, botones hacia el formulario, CALL NOW flotante y contenedor de GTM.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { BUSINESS_PHONE_HREF } from "../src/config/business.ts";
import { CB_CONFIRMATION } from "../src/lib/cbCopy.ts";
import { MOBILE_QUERY, hideFloatingCall, latestVisibility, watchInView } from "../src/lib/cbFloatingCall.ts";
import { renderCustomBuildsAnchors, renderCustomBuildsHtml } from "./helpers/render-form.ts";

const read = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

test("A3: la confirmación es el texto exacto del requerimiento y la página no promete un plazo", () => {
  assert.equal(CB_CONFIRMATION, "Your request has been received. Our team will contact you to discuss your project.");
  for (const f of ["src/components/custom-builds/EstimateRequest.tsx", "src/pages/CustomBuilds.tsx", "src/lib/cbCopy.ts"]) {
    assert.doesNotMatch(read(f), /business day|within one|24 hours|same day/i, f);
  }
});

test("CustomBuilds: la foto de Vision to Reality acompaña al formulario en escritorio", () => {
  const src = read("src/pages/CustomBuilds.tsx");
  assert.match(src, /order-last lg:order-none lg:sticky lg:top-28 lg:col-start-1 lg:row-start-2/);
});

test("B9: .lovable/plan.md ya no existe (describía un segundo contenedor GTM que no está aplicado)", () => {
  assert.equal(existsSync(new URL("../.lovable/plan.md", import.meta.url)), false);
  assert.doesNotMatch(read("index.html"), /GTM-P77D69RV/);
  assert.match(read("index.html"), /GTM-W2VG66T5/);
});

type Entry = { target: unknown; isIntersecting: boolean };

/** IntersectionObserver simulado: guarda el callback para entregar lotes a mano. */
function fakeObserver() {
  const made: { cb: (entries: Entry[]) => void; observed: unknown[]; disconnected: boolean }[] = [];
  class FakeIO {
    rec: (typeof made)[number];
    constructor(cb: (entries: Entry[]) => void) { this.rec = { cb, observed: [], disconnected: false }; made.push(this.rec); }
    observe(t: unknown) { this.rec.observed.push(t); }
    disconnect() { this.rec.disconnected = true; }
  }
  return { FakeIO, made };
}

test("NAV-R3-01: un lote con dos entradas del formulario (entra y sale) deja el estado de la ÚLTIMA", () => {
  const form = {};
  const { FakeIO, made } = fakeObserver();
  const states: boolean[] = [];
  watchInView(form, (v) => states.push(v), FakeIO);
  assert.deepEqual(made[0].observed, [form]);

  made[0].cb([{ target: form, isIntersecting: true }, { target: form, isIntersecting: false }]); // entró y salió
  assert.deepEqual(states, [false]); // fuera de pantalla: CALL NOW visible (la primera entrada lo habría ocultado)
  made[0].cb([{ target: form, isIntersecting: false }, { target: form, isIntersecting: true }]); // salió y entró
  assert.deepEqual(states, [false, true]);
  // y con tres
  made[0].cb([{ target: form, isIntersecting: false }, { target: form, isIntersecting: true }, { target: form, isIntersecting: false }]);
  assert.equal(states.at(-1), false);
});

test("NAV-R3-01: las entradas de otros elementos no cuentan; un lote sin el formulario no cambia nada; disconnect se propaga", () => {
  const form = {}, other = {};
  assert.equal(latestVisibility([{ target: form, isIntersecting: true }, { target: other, isIntersecting: false }], form), true);
  assert.equal(latestVisibility([{ target: other, isIntersecting: true }], form), null);
  assert.equal(latestVisibility([], form), null);

  const { FakeIO, made } = fakeObserver();
  const states: boolean[] = [];
  const stop = watchInView(form, (v) => states.push(v), FakeIO);
  made[0].cb([{ target: other, isIntersecting: true }]);
  assert.deepEqual(states, []);
  stop();
  assert.equal(made[0].disconnected, true);
});

test("NAV-R3-01: sin IntersectionObserver no avisa nunca (CALL NOW queda visible) y la función de parada no lanza", () => {
  const states: boolean[] = [];
  const stop = watchInView({}, (v) => states.push(v), null);
  assert.doesNotThrow(stop);
  assert.deepEqual(states, []);
});

test("NAV-03: CALL NOW no se dibuja mientras el formulario está en pantalla en móvil; en escritorio y antes de hidratar sí", () => {
  assert.equal(hideFloatingCall(true, true), true);
  assert.equal(hideFloatingCall(true, false), false);
  assert.equal(hideFloatingCall(false, true), false);
  assert.equal(hideFloatingCall(false, false), false);
  assert.equal(MOBILE_QUERY, "(max-width: 767px)");
  const page = read("src/pages/CustomBuilds.tsx");
  assert.match(page, /const \[mobile, setMobile\] = useState\(false\)/); // visible por defecto
  assert.match(page, /const \[formInView, setFormInView\] = useState\(false\)/);
  assert.match(page, /watchInView\(form, setFormInView\)/); // el observador y su regla de la entrada más reciente viven en cbFloatingCall (probados aparte)
  assert.match(page, /\{!hideFloatingCall\(mobile, formInView\) && <FloatingCallButton \/>\}/);
});

test("TXT-01: la página renderizada trae el teléfono solo desde @/config/business", async () => {
  const html = await renderCustomBuildsHtml();
  assert.ok(html.includes(`href="${BUSINESS_PHONE_HREF}"`));
  // todo enlace tel: de la página es el del negocio
  const tels = new Set([...html.matchAll(/href="(tel:[^"]*)"/g)].map((m) => m[1]));
  assert.deepEqual([...tels], [BUSINESS_PHONE_HREF]);
});

test("cableado: los tres botones 'Request a Custom Build Estimate' de la página llaman a goToEstimate (elementos que React crea al renderizar)", async () => {
  const { anchors, goToEstimate } = await renderCustomBuildsAnchors();
  assert.deepEqual(anchors.map((a) => a.cta), ["hero", "after_projects", "after_process"]);
  for (const a of anchors) assert.equal(a.onClick, goToEstimate, String(a.cta));
});

test("cableado: goToEstimate evita la navegación, desplaza a la sección #estimate y enfoca su encabezado sin desplazar de nuevo", async () => {
  const { goToEstimate } = await renderCustomBuildsAnchors();
  const call = (reduce: boolean, conSeccion = true) => {
    const log: unknown[][] = [];
    const g = globalThis as Record<string, unknown>;
    const had = { window: g.window, document: g.document };
    g.window = { matchMedia: () => ({ matches: reduce }) };
    g.document = {
      getElementById: (id: string) => id === "estimate" ? (conSeccion ? { scrollIntoView: (o: unknown) => log.push(["scroll", o]) } : null)
        : id === "estimate-heading" ? { focus: (o: unknown) => log.push(["focus", o]) } : null,
    };
    try { (goToEstimate as (e: unknown) => void)({ preventDefault: () => log.push(["prevent"]) }); }
    finally { g.window = had.window; g.document = had.document; if (had.window === undefined) delete g.window; if (had.document === undefined) delete g.document; }
    return log;
  };
  assert.deepEqual(call(false), [["prevent"], ["scroll", { behavior: "smooth", block: "start" }], ["focus", { preventScroll: true }]]);
  assert.deepEqual(call(true), [["prevent"], ["scroll", { behavior: "auto", block: "start" }], ["focus", { preventScroll: true }]]); // reduced motion
  assert.deepEqual(call(false, false), [["prevent"]]); // sin la sección no hace nada más
});
