# Versiones de la política de privacidad y los términos

Copia de cada versión publicada en showroommiami.com, para saber qué texto aceptó un cliente en una fecha. Esta carpeta no se publica en el sitio.

**Para saber qué aceptó un cliente:** toma la fecha de su envío y busca en la tabla la versión que regía ese día.

**Al cambiar la política o los términos:**

1. Cambia el texto y la fecha "Last Updated" de la página.
2. Corre `npm run legal:archivar -- privacy-policy "qué cambió"` (o `terms-of-service`). Necesita Google Chrome en la computadora.
3. Sube los archivos nuevos en el mismo PR. La prueba `tests/legal-versiones.test.ts` falla si falta este paso.

**Sobre las fechas:** "Rige desde" es el día (hora de Miami) en que el texto entró a la rama principal del sitio. En las versiones anteriores al 30 de diciembre de 2026, recuperadas del historial de Git, la publicación pudo tener una diferencia de horas o días. Si hubo varios cambios el mismo día, se guarda el último. Las copias no llevan el menú ni el pie de la página.

<!-- tabla: la escribe scripts/legal.mjs, no se edita a mano -->

## Privacy Policy

| Versión | Rige desde | Rige hasta | Fecha que mostraba | Qué cambió | Origen | Copia |
|---|---|---|---|---|---|---|
| 2025-08-25 | 2025-08-25 | 2025-11-17 | 2025-07-31 | Primera versión. | commit e5a31ef | [PDF](privacy-policy/2025-08-25.pdf) · [texto](privacy-policy/2025-08-25.txt) |
| 2025-11-17 | 2025-11-17 | 2026-07-27 | ninguna | Suma el consentimiento de mensajes de texto (SMS). | commit e3af9a0 | [PDF](privacy-policy/2025-11-17.pdf) · [texto](privacy-policy/2025-11-17.txt) |
| 2026-07-27 | 2026-07-27 | 2026-10-26 | 2026-07-23 | Texto completo nuevo, con fecha visible del 23 de julio de 2026. | commit de6f59d | [PDF](privacy-policy/2026-07-27.pdf) · [texto](privacy-policy/2026-07-27.txt) |
| 2026-10-26 | 2026-10-26 | 2026-11-02 | 2026-10-26 | Grabación de llamadas, plazos y medición con Google (anl-05). | commit f24cd61 | [PDF](privacy-policy/2026-10-26.pdf) · [texto](privacy-policy/2026-10-26.txt) |
| 2026-11-02 | 2026-11-02 | 2026-12-30 | 2026-11-01 | Formulario de Custom Builds: datos, fotos y dónde se guardan. | commit 6a70ef6 | [PDF](privacy-policy/2026-11-02.pdf) · [texto](privacy-policy/2026-11-02.txt) |
| 2026-12-30 | 2026-12-30 | 2026-12-31 | 2026-12-30 | Formularios de Contacto y Renta en Jotform, autorización de reparación y fotos para marketing. | PR que publica esta versión | [PDF](privacy-policy/2026-12-30.pdf) · [texto](privacy-policy/2026-12-30.txt) |
| 2026-12-31 | 2026-12-31 | vigente | 2026-12-31 | Custom Builds pasa a Jotform (secciones 2, 4 y 12); lo recibido con el formulario anterior sigue en Google Workspace y Cloudflare | PR que publica esta versión | [PDF](privacy-policy/2026-12-31.pdf) · [texto](privacy-policy/2026-12-31.txt) |

## Terms and Conditions

| Versión | Rige desde | Rige hasta | Fecha que mostraba | Qué cambió | Origen | Copia |
|---|---|---|---|---|---|---|
| 2025-08-25 | 2025-08-25 | 2025-11-17 | 2025-01-01 | Primera versión. | commit e5a31ef | [PDF](terms-of-service/2025-08-25.pdf) · [texto](terms-of-service/2025-08-25.txt) |
| 2025-11-17 | 2025-11-17 | 2025-11-26 | 2025-11-17 | Texto completo nuevo, con la sección de mensajes de texto (SMS). | commit 7fcce09 | [PDF](terms-of-service/2025-11-17.pdf) · [texto](terms-of-service/2025-11-17.txt) |
| 2025-11-26 | 2025-11-26 | 2025-12-02 | 2025-11-17 | Mensajes de texto: consentimiento solo por formulario del sitio, ayuda y avisos estándar. | commit 3490e70 | [PDF](terms-of-service/2025-11-26.pdf) · [texto](terms-of-service/2025-11-26.txt) |
| 2025-12-02 | 2025-12-02 | vigente | 2025-11-17 | Mensajes de texto: cambia los tipos de mensaje (inspección y confirmación en lugar de seguimiento). | commit 54da7b5 | [PDF](terms-of-service/2025-12-02.pdf) · [texto](terms-of-service/2025-12-02.txt) |
