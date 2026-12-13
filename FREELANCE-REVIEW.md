# Portfolio · auditoría y mejora acotada para Webcraft

13 de diciembre de 2026. Base `8f24aec`; cambio original preservado en `feature/webcraft-contact` (`924deaa`), preparado ahora en la rama independiente `review/webcraft-contact-20261213`. Alcance autorizado: mejorar contacto/CTA y preparar el enlace a futuros servicios conservando identidad y estructura. No se modificaron APIs, variables, despliegues ni credenciales.

## Auditoría inicial y plan presentado antes de cambios

Se revisaron repositorio, instrucciones, componentes, traducciones, datos, estilos, pruebas y documentación. La versión publicada se abrió en Chromium, sin enviar formularios. Coincide con la base local: SolidJS + Vite, retrato, IBM Plex Sans autoalojada, paleta oscura, siete secciones principales y contenido español/inglés.

Hallazgos del recorrido comercial:

| Prioridad | Ubicación | Hallazgo inicial | Tratamiento |
| --- | --- | --- | --- |
| Media | `src/components/Hero.jsx` | La acción dominante dirige a proyectos; el contacto exige avanzar a otra parte de la portada | CTA secundaria directa «Hablemos de tu proyecto», sin quitar «Explorar proyectos» |
| Baja | `src/components/Contact.jsx` | Contacto genérico para oportunidades y encargos, sin orientar el contenido de cada consulta | Guía breve para proyecto/rol y explicación del enlace de correo |
| Baja | `src/components/Services.jsx`, pie | No hay acceso preparado a la nueva marca comercial | Enlace discreto «Webcraft · Próximamente» hacia una explicación en servicios; URL externa vacía hasta aprobación |
| Pendiente anterior | `VALIDATION.md` | La entrega previa documenta TBT móvil variable y límites de correo real/teclado Safari | Se conservan como antecedentes, sin declarar que esta tarea los haya resuelto |

Plan comunicado: preservar diseño y secciones; limitar cambios al recorrido contacto/servicios; crear el comercial en un repositorio hermano; revisar ambas versiones en navegador y entregar informes sin despliegue. Aplicadas Webcraft Guard, Frontend Design, Modern Web Guidance y Web Design Guidelines. Modern Web Guidance guio etiquetas, autocomplete y estados de interacción; se mantuvo el sistema de diseño existente.

## Resultado y pruebas

- **PASS:** build de producción y prerender ES/EN. JS 53,28 kB (gzip 19,83), CSS 16,41 kB (gzip 4,38); HTML ES 27.797 bytes, EN 27.365 bytes.
- **PASS:** `npm test`, 5 pruebas de contenido/idioma, formulario y API con transporte simulado. No se enviaron correos.
- **PASS parcial:** suite existente en Chromium, Firefox y WebKit: **72 PASS, 0 FAIL, 1 NOT RUN**. Incluye siete anchuras en ambos idiomas, axe, navegación, menú móvil, idioma y preservación de borrador, error/timeout/rate limit/falsa respuesta de éxito y duplicados del formulario, sin JavaScript y contenido largo.
- **PASS:** comprobación adicional en Chromium: nueva CTA llega a `#contact`; enlace de Webcraft llega a `#freelance-services`; permanecen en orden `hero`, `about`, `projects`, `experience`, `skills`, `services`, `contact`.
- **PASS:** revisión visual de portada/contacto en capturas; el botón adicional respeta tokens y jerarquía. La guía añade contexto sin reemplazar el formulario ni el correo directo.
- **PASS:** `git diff --check`; `npm audit --omit=dev` sin avisos en esa ejecución. No se afirma una auditoría de seguridad completa ni se cambian dependencias.
- **NOT RUN:** entrega real de correo, configuración/cabeceras de producción, dispositivos físicos, lector de pantalla y zoom real. Llegada al skip link con Tab en WebKit queda pendiente de Safari con navegación completa por teclado, igual que en la suite anterior.
- **NOT RUN en esta tarea:** nueva medición de rendimiento del portfolio; no se atribuye mejora sobre las cifras históricas de VALIDATION.md.

Web Design Guidelines se revisó en componentes y estilos afectados: etiquetas, enlaces semánticos, foco visible, áreas de acción, responsive y contenido largo. Se mantiene autocomplete semántico y sentence case según instrucciones. La sección de contacto existente conserva sus estados y contratos de envío. Su proveedor real no se valida mediante mocks.

## Enlace preparado e independencia

`src/data/freelance.js` contiene `freelanceUrl = ''`. El enlace usa una ancla local útil mientras Webcraft no tenga URL aprobada. Tras publicar y revisar el sitio comercial, introducir su URL HTTPS y actualizar la etiqueta bilingüe de «Próximamente». No se apunta a localhost, a un dominio inventado ni al despliegue de FaktuDash.

Webcraft está en `../webcraft`, con su propio Git, paquete/lockfile y configuración. Usa únicamente datos públicos de identidad y contacto autorizados por el titular; no importa código, `.env`, claves de Resend/Vercel/Supabase/Stripe, BD ni despliegues del portfolio o FaktuDash. No se tocó FaktuDash, que permanece en `c3ebbf7` y limpio.

Revisión local: http://127.0.0.1:4173/. Webcraft: http://127.0.0.1:4321/. Evidencias en `directorio local externo portfolio-final/` y capturas del directorio superior. Informe comercial completo: `../webcraft/VALIDATION.md`; preparación Pages/condiciones del proveedor: `../webcraft/DEPLOYMENT.md`.

## Sincronización para revisión

La nueva validación mantiene 5/5 pruebas unitarias, build y prerender ES/EN aprobados, y 72 comprobaciones de navegador aprobadas con 0 fallos y 1 NOT RUN en Chromium, Firefox y WebKit. El caso pendiente sigue siendo el acceso secuencial por Tab al skip link de WebKit en este entorno. Se usa transporte sintético para el formulario: no se enviaron correos reales.

El enlace de Webcraft continúa como «Próximamente» y `freelanceUrl` vacío, con destino local útil. Esta rama se prepara para push y pull request contra `master`, sin merge. Se conserva el commit original en su rama y se retiran rutas privadas del ordenador de este informe antes de enviarlo. La acción de GitHub Pages existente solo se activa por push a `main`; no se toca esa rama ni la rama de producción `master`.

Pendientes: revisar resultados visuales y la pull request con el titular antes de integrar; mantener la aprobación comercial/legal y la prueba real de canales de Webcraft separadas. No se ha ejecutado un despliegue de producción, compra o alta de hosting.
