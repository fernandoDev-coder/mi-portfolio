# Portfolio 2.0 — entrega y validación

Fecha de revisión: 13 de diciembre de 2026. Entorno: Windows, Node 24.12.0, vista local de producción en `http://127.0.0.1:4173`. Rama `feature/portfolio-v2`, base `9de69d6`.

## Resultado implementado

- Identidad editorial oscura, acento derivado de la fotografía existente, tipografía local y composiciones distintas para proyectos, trayectoria, stack y servicios.
- Identidad profesional y Proceed Group actualizados desde agosto de 2025, evolución desde trainee y responsabilidades del encargo. DevOps e idiomas conservados del contenido anterior.
- Seis casos de estudio con estados, reto, solución y tecnologías verificables. TerraData se señala como privado; se conserva el enlace histórico de TakeYourSeat, que redirige al repositorio renombrado.
- Servicios separados entre oferta directa y alcance que requiere estudio. La solicitud de propuesta rellena el asunto sin sobrescribir un borrador existente.
- SolidJS y Vite conservados; datos y traducciones separados del renderizado. HTML inicial completo para `/` y `/en/`, hidratación, canonical, hreflang, Open Graph, Person/ProfilePage/CreativeWork, sitemap y robots.
- Formulario con errores localizados, foco en el primer campo incorrecto, preservación del borrador, protección contra duplicados, timeout y confirmación solo ante respuesta válida. APIs conservadas y endurecidas, sin entrega real de correos durante las pruebas.
- Dependencias sin uso y activos de plantilla eliminados. Actualizaciones compatibles fijadas en el lockfile, sin añadir dependencias de aplicación.

## Resultados ejecutados

| Comprobación | Resultado | Evidencia y alcance |
| --- | --- | --- |
| Build inicial | PASS | Vite 6.4.1; JS 57,01 kB / gzip 22,58 kB; sin HTML de contenido inicial |
| Build final | PASS | Vite 6.4.6, Solid 1.9.21; HTML ES 27.072 bytes, EN 26.657 bytes; JS 51,71 kB / gzip 19,29 kB; CSS 16,01 kB / gzip 4,30 kB |
| `npm test` | PASS | 5 pruebas: validación, escape HTML, API con transporte simulado, paridad de contenido y datos estructurados |
| `npm audit` | PASS | 0 vulnerabilidades en el árbol final; se corrigieron los 10 avisos del árbol inicial |
| Navegador | PASS con límite indicado | 72 comprobaciones aprobadas, 0 fallidas, 1 NOT RUN; Chromium, Firefox y WebKit |
| Responsive | PASS | 320, 360, 390, 768, 1024, 1440 y 1920 CSS px, en español e inglés y en los tres motores; sin overflow horizontal, imágenes decodificadas |
| Accesibilidad automatizada | PASS | 12 análisis axe (ES/EN × 390/1440 × 3 motores), sin infracciones ni reglas inconclusas; Webcraft también revisa siete anchuras en Chromium |
| Idioma | PASS | Cambio, recarga, persistencia, metadatos, almacenamiento bloqueado y borrador conservado |
| Navegación | PASS | Destinos de todas las anclas, menú móvil, cierre con Escape y retorno de foco; enlace para solicitar propuesta |
| Formulario | PASS, transporte simulado | Validación sin petición, error HTTP, HTML inesperado con HTTP 200, 429, indisponibilidad, red fallida, timeout, confirmación y prevención de doble envío |
| API de contacto y health | PASS, pruebas aisladas | Métodos, límites, honeypot, temporización, configuración ausente, escape HTML, proveedor rechazado y fallo sin detalles internos; health conserva `{ ok: true }` |
| HTML sin JavaScript | PASS | Contenido y seis proyectos legibles en ambos idiomas; email accesible; formulario deshabilitado con alternativa explicada |
| Teclado y movimiento | PASS parcial | Skip link en Chromium/Firefox, Escape del menú y Tab secuencial hasta todos los campos diferidos en los tres motores; reduced motion sin desplazamiento suave |
| Runtime | PASS | Sin excepciones de aplicación en los recorridos; auditoría final sin errores de consola/red en la carga normal |
| Rutas de salida | PASS local | `/`, `/en/`, `/robots.txt`, `/sitemap.xml` y `/api/health` responden 200 con su tipo esperado |
| Privacidad | PASS dentro del alcance revisado | Sin `.env` versionado, sin referencias a secretos de correo en `src`; solo identidad y hechos autorizados; no se extrajo código de TerraData ni datos corporativos |
| `git diff --check` | PASS | Sin errores de whitespace |

No había scripts de lint o typecheck configurados en el proyecto; no se presentan como ejecutados.

## Lighthouse y rendimiento

Lighthouse 13.8.0, Chromium 159, build servido en loopback. Una medición final de las cuatro categorías por factor de forma, con CPU/red simuladas:

| Factor | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Móvil | 95 | 100 | 100 | 100 | 762 ms | 244 ms | 0 |
| Escritorio | 95 | 100 | 100 | 100 | 447 ms | 168 ms | 0,00016 |

Se superó el objetivo orientativo de 90 en las cuatro categorías de esas muestras. La muestra móvil aún supera el presupuesto adicional de TBT de 200 ms; no se oculta ese resultado. Son mediciones de laboratorio, no INP ni Core Web Vitals de usuarios reales. No se midió Lighthouse sobre la versión anterior publicada y no se atribuye una mejora comparativa de puntuación frente a ella.

El inspector de rendimiento de Webcraft Guard se ejecutó además con **tres muestras frías por factor**, pasando por su proxy restringido. Resultado final: **15 PASS, 1 FAIL**, estado **FAIL** por el presupuesto móvil de TBT de 200 ms. Medianas: móvil LCP 916 ms, TBT 307 ms (181–464 ms), CLS 0; escritorio LCP 475 ms, TBT 1 ms (0–3,5 ms), CLS 0. Se registraron 6 peticiones y 153.240 bytes transferidos por muestra en ese servidor local. Los presupuestos de LCP, CLS y número de peticiones pasan; el de TBT móvil queda pendiente. No se aumentó el umbral para convertir el resultado en PASS.

La primera medición de esta implementación mostró 70/93 en rendimiento y más tiempo de layout. Se añadió renderizado diferido nativo a cuatro secciones inferiores, con tamaños intrínsecos y fallback normal. Las regresiones de teclado y navegación se repitieron después. Los informes previos se conservan; las puntuaciones tienen variación entre ejecuciones y configuraciones de proxy.

## Webcraft Guard 2.4

Skill instalada y leída en `C:/Users/fercu/.agents/skills/webcraft-kit/webcraft-guard/SKILL.md`. Se aplicaron los protocolos de diseño, UX, ingeniería, responsive, integridad de estado, contrato de acciones, contexto, regresión y entrega local. Frontend Design guio la identidad; Modern Web Guidance informó formularios, accesibilidad y renderizado diferido; Web Design Guidelines se revisó sobre los componentes y estilos.

Inspector final `web-audit.mjs`: **84 PASS, 0 FAIL, 37 NOT RUN, 10 NOT APPLICABLE**, exit code 0, estado global **NOT RUN**. Este estado se conserva: exit 0 no equivale a aprobación completa ni a sitio listo para producción.

- Responsive: 28 PASS (overflow e imágenes en dos idiomas y siete anchuras).
- Runtime: 14 PASS. Accesibilidad: 14 PASS.
- Rutas: 14 PASS. El rastreo automático se limitó a las dos páginas; las anclas se verificaron por separado en Playwright. No se convierte la limitación del crawler en PASS.
- Diseño: 8 PASS de medición; señales heurísticas y revisión visual se mantienen separadas del resultado automático. La revisión de capturas encuentra jerarquía y composición diferenciadas; las filas del stack y las etiquetas de tecnologías son agrupaciones de información, no doce tarjetas de proyectos. Los casos de estudio contienen reto y solución. Las medidas de lectura se contienen con columnas y límites CSS.
- Seguridad: 6 PASS de observación, 11 señales/propiedades pendientes de evaluación específica. El aviso de `innerHTML` corresponde a plantillas compiladas de Solid; no existe un sink de HTML de usuario en `src`. Las entradas del formulario se escapan en servidor. La revisión de secretos y validación es acotada; no constituye una auditoría de seguridad completa.
- El inspector funcional declarativo de la skill no se ejecutó sobre contenido real: su contrato exige fixtures sintéticos. Los flujos de este portfolio se probaron mediante el script Playwright del proyecto, con datos ficticios y transporte interceptado.
- No se activaron capturas de la skill indicando falsamente que la identidad profesional era sintética. Las capturas autorizadas del portfolio se hicieron con Playwright aparte y se revisaron visualmente.

La primera pasada detectó etiquetas accesibles que no incluían todo el texto visible y un caso de cierre del menú en WebKit; se corrigieron y se repitieron sus comprobaciones. La primera pasada extensa también sufrió interrupciones de navegación en WebKit; no se contabiliza como aprobada. El informe final usa un alcance acotado y se complementa con las pruebas de tres motores.

## Límites y pendientes

- **NOT RUN:** entrega real a Resend/buzón, configuración y cabeceras efectivas de producción, pruebas de un despliegue nuevo. No se han enviado correos, publicado, hecho push ni merge.
- **NOT RUN:** llegada al skip link usando Tab en el WebKit de este entorno. Tab sí alcanza los campos del formulario. Falta un Safari configurado con navegación completa por teclado.
- **NOT RUN:** lectores de pantalla nativos, dispositivos físicos y zoom real del navegador a 200/400 %. Las anchuras CSS prueban reflow, no equivalencia con hardware.
- El limitador de contacto heredado vive en memoria por instancia; no es una cuota global distribuida en serverless.
- No hay autenticación, pagos, Supabase ni base de datos en este portfolio; las comprobaciones correspondientes no aplican a esta implementación.
- Completar personalmente tecnologías/plataforma de reservas de los prototipos, capturas y enlaces públicos autorizados, datos DevOps adicionales y la decisión sobre acceso público a TerraData. Los huecos se explican sin inventar información.

## Archivos

Modificados: `.env.example`, `.gitignore`, `package.json`, `package-lock.json`, `index.html`, `vite.config.js`, `src/App.jsx`, `src/App.css`, `src/index.jsx`, `src/index.css`, `api/contact.js`, `api/_lib/contact.js`.

Añadidos: `src/components/{Header,Hero,Projects,Experience,Skills,Services,Contact}.jsx`, `src/data/{profile,projects,experience,skills}.js`, `src/i18n/copy.js`, `src/lib/{language,contact,seo}.js`, `src/entry-server.jsx`, `scripts/{prerender,browser-check,lighthouse-check}.mjs`, `tests/{contact,content}.test.mjs`, `public/fonts/ibm-plex-sans-latin.woff2`, `public/fonts/OFL.txt`, `vercel.json`, `README.md`, `DESIGN.md`, `VALIDATION.md`.

Eliminados tras comprobar referencias: `src/assets/solid.svg`, `public/vite.svg` y `package-lock-fernandoTORRE.json` (lockfile alternativo no usado por npm). `api/health.js`, la fotografía y el favicon existentes se conservan.

## Evidencias locales

Directorio: `C:/Users/fercu/.codex/tmp/portfolio-v2-evidence/` (fuera de Git).

- `browser-results.json`: pruebas funcionales y axe.
- `webcraft-optimized/report.json` y `report.md`: inspector final después de la optimización.
- `webcraft-performance-final/`: repeticiones de rendimiento con proxy restringido.
- `lighthouse-mobile.{json,html}`, `lighthouse-desktop.{json,html}`: mediciones finales de las cuatro categorías.
- `es-390.png`, `es-1440.png`, `en-390.png`, `en-1440.png`: capturas completas. Para que las secciones diferidas aparezcan, el viewport de captura es alto; las pruebas de reflow y axe usan 900 px de altura.
- `baseline.png`, `published.png`: estado previo. Los informes de primeras pasadas permanecen separados.

Ejecución local y edición de contenido: [README.md](README.md). Criterio visual, arquitectura y fuentes: [DESIGN.md](DESIGN.md).
