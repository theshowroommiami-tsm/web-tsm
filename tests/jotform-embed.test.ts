import { test } from "node:test";
import assert from "node:assert/strict";
import { JOTFORM_FORMS, jotformHeight, jotformSrc, jotformSubmitted } from "../src/lib/jotformEmbed.ts";

const ID = JOTFORM_FORMS.contact;

test("la dirección lleva el origen de la visita y la página de llegada sin su query", () => {
  const u = new URL(jotformSrc(ID, { origen: "google_ads", click_id_tipo: "gbraid", click_id: "abc", utm_source: "google", aterrizaje: "/exotic-rentals", referrer: "google.com" }, "/"));
  assert.equal(u.origin + u.pathname, `https://form.jotform.com/${ID}`);
  assert.deepEqual(Object.fromEntries(u.searchParams), { gbraid: "abc", utm_source: "google", landing_page: "https://showroommiami.com/exotic-rentals" });
});

test("sin atribución solo manda la página actual", () => {
  assert.deepEqual(Object.fromEntries(new URL(jotformSrc(ID, null, "/")).searchParams), { landing_page: "https://showroommiami.com/" });
});

test("solo acepta el alto de su propio formulario y desde Jotform", () => {
  assert.equal(jotformHeight("https://form.jotform.com", `setHeight:912.4:${ID}`, ID), 913);
  assert.equal(jotformHeight("https://evil.example", `setHeight:912:${ID}`, ID), null);
  assert.equal(jotformHeight("https://notjotform.com", `setHeight:912:${ID}`, ID), null);
  assert.equal(jotformHeight("https://form.jotform.com", "setHeight:912:1", ID), null);
  assert.equal(jotformHeight("https://form.jotform.com", `setHeight:999999:${ID}`, ID), null);
  assert.equal(jotformHeight("https://form.jotform.com", { action: "submission-completed" }, ID), null);
});

test("solo da por enviado el aviso de su propio formulario y desde Jotform", () => {
  const ok = { action: "submission-completed", formID: ID };
  assert.equal(jotformSubmitted("https://submit.jotform.com", ok, ID), true);
  assert.equal(jotformSubmitted("https://evil.example", ok, ID), false);
  assert.equal(jotformSubmitted("https://submit.jotform.com", { ...ok, formID: "1" }, ID), false);
  assert.equal(jotformSubmitted("https://submit.jotform.com", "setHeight:295", ID), false);
});
