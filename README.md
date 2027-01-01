# web-tsm — showroommiami.com

Sitio web de The Showroom Miami. React, Vite, TypeScript, Tailwind y Supabase, desplegado en Netlify.
Las reglas del repositorio están en `CLAUDE.md`; la gobernanza, en `theshowroommiami-tsm/gobernanza-tsm`.

## Comandos

```sh
npm run dev      # servidor de desarrollo
npm run build    # cliente, servidor y prerender
npm run lint
npm test         # pruebas unitarias (node:test, Node 22.6 o superior)
```

## Custom Builds (TRD-049)

- Formulario: `src/components/custom-builds/EstimateRequest.tsx`, en `/custom-builds`. Usa el de Jotform (TRD-052);
  los formularios del sitio están en `src/lib/jotformEmbed.ts`.
- Medición (GA4 y Ads): `src/lib/cbDataLayer.ts`, según analytics-tsm anl-06.
- El sistema anterior (formulario propio, Netlify Functions, Turnstile y R2) se retiró; está en el historial de git.
- `receptor/apps-script/Code.gs` se conserva: es el programa de la planilla de solicitudes anteriores, que sigue quitando
  las miniaturas a los 12 meses. Ya no recibe solicitudes nuevas. Se retira cuando venza el plazo de la última. Contrato en
  gobernanza-tsm, `docs/satelites/web-tsm/anexos/web-01-receptor-custom-builds.md`.
