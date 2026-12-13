# Fernando Lara Millán — Portfolio 2.0

Portfolio bilingüe en SolidJS y Vite. El build genera HTML completo en español (`/`) e inglés (`/en/`) con el renderizador de Solid y lo hidrata en el navegador. No requiere servidor SSR ni servicios nuevos.

## Ejecutar en local

Con Node.js 22 o superior y npm:

```powershell
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1 --port 5173
```

Abre http://127.0.0.1:5173. Para revisar el artefacto de producción, incluidos HTML estático y metadatos:

```powershell
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1 --port 4173
```

Abre http://127.0.0.1:4173 y http://127.0.0.1:4173/en/. En macOS/Linux se puede usar `npm` en lugar de `npm.cmd`.

**El servidor local no envía correos.** `/api/contact` responde 503 con un mensaje de indisponibilidad. El formulario informa de ello y conserva el texto. El enlace de email funciona con la aplicación de correo del visitante. `/api/health` local identifica el modo de preview; la función de producción original sigue devolviendo `{ ok: true }`.

## Editar contenido

| Archivo | Contenido |
| --- | --- |
| `src/data/profile.js` | Identidad, email, GitHub, fotografía, dominio canónico |
| `src/data/projects.js` | Proyectos, estado, problema, solución, tecnologías y enlaces verificables |
| `src/data/experience.js` | Proceed, experiencia previa y formación, en ambos idiomas |
| `src/data/skills.js` | Áreas y contexto de aplicación de tecnologías |
| `src/i18n/copy.js` | Interfaz, titulares, servicios y mensajes del formulario |
| `src/components/` | Componentes por sección |
| `src/lib/` | Idioma, validación de contacto y datos estructurados |
| `src/index.css`, `src/App.css` | Tokens, tipografía y composición responsive |
| `scripts/prerender.mjs` | HTML, metadatos, sitemap y robots generados en el build |

Después de editar datos, ejecutar el build para regenerar también el HTML y los metadatos. `dist` y `dist-ssr` son artefactos ignorados por Git. No editar sus copias de contenido.

El idioma explícito `/en/` tiene prioridad; `/` recupera una preferencia válida de `portfolio-language` cuando existe. Sin preferencia se muestra español. El selector conserva los datos del formulario y actualiza URL, metadatos y `lang`. Si el almacenamiento está bloqueado, funciona durante la visita sin persistencia.

## Contacto y despliegue

Se conservan `api/contact.js`, `api/_lib/contact.js` y `api/health.js`. La entrega de correo usa la integración existente con Resend. Configuración de servidor: `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL`. Nunca usar prefijos `VITE_` para secretos. La única configuración pública del formulario es `VITE_CONTACT_API_URL`, que por defecto apunta a `/api/contact`.

Las pruebas interceptan el transporte; no confirman entrega real a un buzón. La API valida y escapa los datos, mantiene honeypot y protección temporal, limita intentos y no expone errores internos del proveedor. El limitador heredado funciona en memoria por instancia; no es una cuota global distribuida en serverless.

La publicación objetivo sigue siendo Vercel. `vercel.json` declara cabeceras básicas, sin modificar dominios ni desplegar. Confirmar configuración de correo y comprobar `/`, `/en/`, `/api/health`, cabeceras y respuestas 404 en el entorno de despliegue antes de publicar. No se ha hecho merge, push ni despliegue.

Se conserva el workflow anterior de GitHub Pages sin activarlo ni cambiar sus disparadores. GitHub Pages sirve archivos estáticos y no ejecuta las funciones de contacto de Vercel; no usarlo como sustituto del despliegue actual sin adaptar esos contratos.

## Comprobaciones

```powershell
npm.cmd test
npm.cmd run build
npm.cmd audit
```

Las pruebas de navegador reutilizan un runtime externo ya instalado, sin añadir Playwright a las dependencias de la web:

```powershell
$env:WEBCRAFT_RUNTIME = 'C:\ruta\al\runtime-webcraft'
$env:EVIDENCE_DIR = 'C:\ruta\a\evidencias-locales'
$env:PREVIEW_URL = 'http://127.0.0.1:4173'
npm.cmd run test:browser
```

El runtime debe contener `playwright` y `@axe-core/playwright`, con los binarios de Chromium, Firefox y WebKit. El script solo admite un destino loopback, intercepta todas las peticiones del formulario y guarda resultados y capturas. No ejecutar contra la web publicada. Los inspectores de Webcraft Guard se ejecutan desde la skill instalada, con configuración y resultados fuera del repositorio.

Ver [VALIDATION.md](VALIDATION.md) para resultados, alcance y limitaciones, y [DESIGN.md](DESIGN.md) para decisiones y procedencia del contenido.

## Información por completar

- Tecnologías concretas de los prototipos E-commerce y Local Business; plataforma de reservas y alcance de esa integración.
- Capturas reales autorizadas y enlaces públicos de Webcraft Guard, ClipRadar y los dos prototipos, si se desea mostrarlos. No se han inventado destinos ni sustituido capturas con maquetas.
- TerraData sigue siendo privado: su enlace histórico se conserva con aviso de acceso. Publicar una demo o abrir el repositorio es una decisión del propietario.
- Empresa, fechas y detalles verificables de la experiencia DevOps, y titulación/centro si se desea añadirlos. No se han inferido.

## Activos

Fotografía original conservada (JPEG, 10.868 bytes; dimensiones explícitas y carga prioritaria). Ya es suficientemente pequeña para esta presentación. IBM Plex Sans Latin se sirve localmente en WOFF2 con su licencia OFL en `public/fonts/OFL.txt`; no hay peticiones a Google Fonts durante una visita. Los diagramas de los proyectos son esquemas explicativos propios, no capturas ni interfaces funcionales.
