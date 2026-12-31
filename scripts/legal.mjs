// Archivo de versiones de la política de privacidad y los términos (carpeta legal/).
// Arma el contenido de cada página tal como lo ve el cliente, sin menú ni pie, desde los archivos
// actuales o desde un commit anterior. Lo usan tests/legal-versiones.test.ts y el comando:
//   npm run legal:archivar -- <privacy-policy|terms-of-service> "<qué cambió>"
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DOCUMENTOS = {
  "privacy-policy": { fuente: "src/pages/PrivacyPolicy.tsx", titulo: "Privacy Policy" },
  "terms-of-service": { fuente: "src/pages/TermsOfService.tsx", titulo: "Terms and Conditions" },
};
export const INDICE = path.join(RAIZ, "legal", "versiones.json");

const require = createRequire(import.meta.url);
// esbuild llega con Vite; se resuelve desde ahí para no sumar una dependencia.
const esbuild = () => createRequire(require.resolve("vite/package.json"))("esbuild");

const leer = (archivo, commit) =>
  commit
    ? execFileSync("git", ["show", `${commit}:${archivo}`], { cwd: RAIZ, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
    : readFileSync(path.join(RAIZ, archivo), "utf8");

/** HTML del contenido legal de una página (sin menú, pie ni botones flotantes). */
export async function htmlLegal(documento, commit) {
  const { fuente } = DOCUMENTOS[documento];
  const propios = {
    name: "propios",
    setup(b) {
      b.onResolve({ filter: /^@\/|^\.\.?\// }, (a) => (a.namespace === "pagina" || a.namespace === "propio" ? { path: a.path, namespace: "propio" } : undefined));
      b.onLoad({ filter: /.*/, namespace: "propio" }, (a) => {
        if (/config\/business$/.test(a.path)) return { contents: leer("src/config/business.ts", commit), loader: "ts", resolveDir: RAIZ };
        // Menú, pie, SEO y demás piezas de alrededor no son parte del texto legal.
        return { contents: "export default () => null; export const pageSEO = {};", loader: "js" };
      });
    },
  };
  const { outputFiles } = await esbuild().build({
    stdin: {
      contents: `import Pagina from "pagina"; import { createElement } from "react"; import { renderToStaticMarkup } from "react-dom/server"; import { StaticRouter } from "react-router-dom/server";
        module.exports = renderToStaticMarkup(createElement(StaticRouter, { location: "/" }, createElement(Pagina)));`,
      loader: "js",
      resolveDir: RAIZ,
    },
    plugins: [
      {
        name: "pagina",
        setup(b) {
          b.onResolve({ filter: /^pagina$/ }, () => ({ path: "pagina", namespace: "pagina" }));
          b.onLoad({ filter: /.*/, namespace: "pagina" }, () => ({ contents: leer(fuente, commit), loader: "tsx", resolveDir: RAIZ }));
        },
      },
      propios,
    ],
    bundle: true, write: false, format: "cjs", platform: "node", jsx: "automatic", logLevel: "silent",
    define: { "process.env.NODE_ENV": '"production"', "import.meta.env": "{}" },
  });
  const modulo = { exports: "" };
  new Function("module", "exports", "require", outputFiles[0].text)(modulo, modulo.exports, require);
  return modulo.exports;
}

const ENTIDADES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'", "&nbsp;": " " };
/** Texto plano, una línea por párrafo; los enlaces conservan su dirección. */
export const textoLegal = (html) =>
  html
    .replace(/<a [^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gs, (_, url, t) => (url.startsWith("tel:") ? t : `${t} [${url}]`))
    .replace(/<li[^>]*>/g, "\n- ")
    .replace(/<br\s*\/?>|<\/?(?:p|h\d|div|ul|ol|section|table|tr|address)[^>]*>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(?:amp|lt|gt|quot|nbsp|#x27);/g, (e) => ENTIDADES[e])
    .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter((l) => l && l !== "-").join("\n") + "\n";

/** Fecha que muestra el texto ("Last Updated" o, si no la trae, "Effective Date"), como AAAA-MM-DD; null si no hay. */
export function fechaVisible(texto) {
  const m = /Last Updated: ([A-Z][a-z]+) (\d{1,2}), (\d{4})/.exec(texto) ?? /Effective Date: ([A-Z][a-z]+) (\d{1,2}), (\d{4})/.exec(texto);
  if (!m) return null;
  const mes = "January February March April May June July August September October November December".split(" ").indexOf(m[1]) + 1;
  return `${m[3]}-${String(mes).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

export const leerIndice = () => (existsSync(INDICE) ? JSON.parse(readFileSync(INDICE, "utf8")) : []);

function pdf(html, titulo, nota, destino) {
  const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  const tmp = mkdtempSync(path.join(tmpdir(), "legal-"));
  try {
    const limpio = html.replace(/ (?:class|style)="[^"]*"/g, "").replace(/<svg.*?<\/svg>/gs, "").replace(/href="\//g, 'href="https://showroommiami.com/');
    writeFileSync(path.join(tmp, "v.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><title>${titulo} - The Showroom Miami</title>
<style>@page{size:letter;margin:20mm 18mm}body{font:11pt/1.5 Georgia,serif;color:#111}h1{font-size:20pt}h2{font-size:14pt;margin:18pt 0 4pt}h3{font-size:12pt;margin:12pt 0 4pt}h1,h2,h3{break-after:avoid}p,ul{margin:6pt 0}a{color:#111}aside{border:1px solid #888;padding:6pt 9pt;font:9pt/1.4 Helvetica,Arial,sans-serif;margin-bottom:14pt}</style>
<aside>${nota}</aside>${limpio}</html>`);
    execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--user-data-dir=${path.join(tmp, "perfil")}`, `--print-to-pdf=${destino}`, pathToFileURL(path.join(tmp, "v.html")).href], { stdio: "ignore", timeout: 60000 });
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

/** Guarda una versión (texto y PDF) y la suma al índice. */
export async function archivar({ documento, version, commit = null, cambio, referencia }) {
  const html = await htmlLegal(documento, commit);
  const texto = textoLegal(html);
  const carpeta = path.join(RAIZ, "legal", documento);
  mkdirSync(carpeta, { recursive: true });
  const nota = `Archived copy. ${DOCUMENTOS[documento].titulo}, version ${version}. Source: web-tsm repository${commit ? `, commit ${commit}` : ""}. Site menu and footer omitted.`;
  writeFileSync(path.join(carpeta, `${version}.txt`), texto);
  pdf(html, DOCUMENTOS[documento].titulo, nota, path.join(carpeta, `${version}.pdf`));
  const indice = leerIndice().filter((v) => !(v.documento === documento && v.version === version));
  indice.push({ documento, version, fechaVisible: fechaVisible(texto), referencia, cambio });
  indice.sort((a, b) => a.documento.localeCompare(b.documento) || a.version.localeCompare(b.version));
  writeFileSync(INDICE, JSON.stringify(indice, null, 2) + "\n");
  escribirTabla(indice);
  return texto;
}

function escribirTabla(indice) {
  const filas = Object.entries(DOCUMENTOS).map(([doc, { titulo }]) => {
    const vs = indice.filter((v) => v.documento === doc);
    return `## ${titulo}\n\n| Versión | Rige desde | Rige hasta | Fecha que mostraba | Qué cambió | Origen | Copia |\n|---|---|---|---|---|---|---|\n` +
      vs.map((v, i) => `| ${v.version} | ${v.version.slice(0, 10)} | ${vs[i + 1]?.version.slice(0, 10) ?? "vigente"} | ${v.fechaVisible ?? "ninguna"} | ${v.cambio} | ${v.referencia} | [PDF](${doc}/${v.version}.pdf) · [texto](${doc}/${v.version}.txt) |`).join("\n");
  });
  const ruta = path.join(RAIZ, "legal", "README.md");
  const marca = "<!-- tabla: la escribe scripts/legal.mjs, no se edita a mano -->";
  const cabeza = readFileSync(ruta, "utf8").split(marca)[0];
  writeFileSync(ruta, `${cabeza}${marca}\n\n${filas.join("\n\n")}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [documento, cambio] = process.argv.slice(2);
  if (!DOCUMENTOS[documento] || !cambio) {
    console.error('Uso: npm run legal:archivar -- <privacy-policy|terms-of-service> "<qué cambió>"');
    process.exit(1);
  }
  const version = fechaVisible(textoLegal(await htmlLegal(documento)));
  if (!version) throw new Error("La página no muestra 'Last Updated'.");
  const ultima = leerIndice().filter((v) => v.documento === documento).at(-1);
  if (ultima && version < ultima.version) throw new Error(`"Last Updated" (${version}) es anterior a la última versión archivada (${ultima.version}). Actualiza la fecha de la página.`);
  await archivar({ documento, version, cambio, referencia: "PR que publica esta versión" });
  console.log(`Guardada: legal/${documento}/${version}.pdf y .txt`);
}
