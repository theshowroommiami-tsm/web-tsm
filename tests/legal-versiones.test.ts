// Archivo de versiones legales (legal/README.md): el texto que ve el cliente tiene que estar guardado.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { DOCUMENTOS, RAIZ, fechaVisible, htmlLegal, leerIndice, textoLegal } from "../scripts/legal.mjs";

// Desde esta versión, el nombre de la copia es la fecha "Last Updated" que muestra la página.
const DESDE = "2026-12-30";
type Version = { documento: string; version: string; fechaVisible: string | null; referencia: string; cambio: string };
const indice: Version[] = leerIndice();

for (const documento of Object.keys(DOCUMENTOS)) {
  const versiones = indice.filter((v) => v.documento === documento);
  const copia = (v: Version, ext: string) => path.join(RAIZ, "legal", documento, `${v.version}.${ext}`);

  test(`${documento}: el texto actual es igual a la última versión archivada`, async () => {
    const actual = textoLegal(await htmlLegal(documento));
    const guardado = readFileSync(copia(versiones.at(-1)!, "txt"), "utf8");
    assert.ok(
      actual === guardado,
      `El texto de ${documento} cambió y no está archivado. Actualiza "Last Updated" y corre: npm run legal:archivar -- ${documento} "qué cambió"`,
    );
  });

  test(`${documento}: cada versión tiene su texto, su PDF y una fecha propia`, () => {
    assert.ok(versiones.length > 0);
    versiones.forEach((v, i) => {
      assert.match(v.version, /^\d{4}-\d{2}-\d{2}$/);
      if (i > 0) assert.ok(v.version > versiones[i - 1].version, `${v.version} no es posterior a ${versiones[i - 1].version}`);
      assert.ok(v.cambio && v.referencia, v.version);
      assert.equal(fechaVisible(readFileSync(copia(v, "txt"), "utf8")), v.fechaVisible, v.version);
      if (v.version >= DESDE) assert.equal(v.fechaVisible, v.version);
      assert.ok(existsSync(copia(v, "pdf")) && readFileSync(copia(v, "pdf")).subarray(0, 5).toString() === "%PDF-", v.version);
    });
  });
}
