# Portfolio 2.0

## Brief y decisiones

Modernización del repositorio existente, para revisión local. Público: responsables técnicos que evalúan experiencia y negocios que necesitan una web o una automatización. Recorrido principal: conocer a Fernando → examinar experiencia/proyectos → contactar con una necesidad concreta.

Identidad: técnica, cercana, precisa. Evitar: grandilocuencia, estética de dashboard, pruebas sociales inventadas. La fotografía y los datos del encargo son los activos autorizados. No se incorporan imágenes de los prototipos comerciales ni contenido privado.

Se compararon dos composiciones:

- **Dossier de ingeniería (elegida):** apertura asimétrica con nombre y retrato, proyectos con diagramas explicativos, experiencia como trayectoria, stack como índice y servicios sobre una superficie clara. Permite leer evidencia técnica y oferta comercial sin confundirlas.
- **Estudio digital:** portada clara de ancho completo y proyectos como galería dominante. Necesitaría capturas reales autorizadas que no están disponibles; dejaría la experiencia SAP en segundo plano.

Esquema de escritorio: `[nombre / propuesta | retrato]`, `[proyecto / solución | esquema]`, `[trayectoria | responsabilidades]`, `[área | aplicación | tecnologías]`, `[servicios | alcance]`, `[contacto | formulario]`. En móvil, orden de lectura único, navegación desplegable y campos a una columna.

Tokens: tinta #151b26, superficie #1d2634, texto #f3f5f8, secundario #b4bfce, acento azul #a9c5ff, papel frío #e9eef5. IBM Plex Sans autoalojada, con fallback Segoe UI/sans-serif. La tipografía y el retrato llevan la identidad; sin gradientes, brillos ni revelados que oculten contenido. Bordes y radios solo agrupan funciones. Alineación izquierda, líneas de lectura contenidas, espacios amplios entre cambios de tema.

El color recoge el fondo de la fotografía existente. Se revisó el riesgo de repetir el patrón de tarjetas oscuras: solo los dos casos destacados usan grandes superficies; el resto son entradas editoriales. Sin números decorativos ni porcentajes de habilidad. Movimiento limitado a respuestas breves de controles y desplazamiento, anulable con reduced motion.

La medición de Lighthouse identificó trabajo de layout en la carga móvil. Se aplica `content-visibility: auto` solo a experiencia, stack, servicios y contacto, todas por debajo del primer viewport, con tamaños intrínsecos estimados distintos en móvil y escritorio. Los navegadores que no soportan la propiedad muestran el contenido normalmente; en impresión se desactiva. Modern Web Guidance informó esta decisión y los patrones de formulario y accesibilidad. La navegación secuencial hacia los campos diferidos se comprueba en los tres motores.

## Contenido y procedencia (13 diciembre 2026)

- Encargo: identidad, responsabilidades de Proceed desde agosto 2025, stack, nuevos proyectos, servicios y sus estados.
- Repositorio previo (9de69d6): experiencia DevOps sin empresa/fechas, inglés B2 certificado, español nativo, descripción de TerraData, TakeYourSeat, email y fotografía.
- GitHub conectado: TerraData existe y es privado; lenguaje principal TypeScript. Se conserva el enlace solicitado con aviso de acceso privado, sin extraer código privado.
- README público de TakeYourSeat: PHP, Laravel, MySQL, Blade, Bootstrap y JavaScript; el enlace histórico proyecto-final redirige al repositorio renombrado.
- Web publicada: abierta en Chromium, mismo título y portada que la base local. El lector web externo no pudo acceder, el navegador sí.
- Sin stack confirmado ni capturas autorizadas para los dos prototipos comerciales: se describe su alcance UX y se indica el stack pendiente. No se atribuyen contratos.

## Arquitectura y recorridos

SolidJS + Vite conservados. Datos bilingües por dominio; componentes por sección y formulario aislado. HTML estático generado con el renderizador de Solid para español e inglés y luego hidratado: un solo árbol y una sola fuente de contenido, sin un framework nuevo ni un servidor SSR en producción. URLs `/` y `/en/`, metadatos y datos estructurados concordantes.

Navegación nativa con anclas y menú móvil no modal. Idioma persistente con tolerancia a almacenamiento bloqueado; cambiar idioma conserva el formulario. Estados de contacto: validación, envío, confirmación del proveedor, límites, fallo, timeout y reintento conservando los datos. Pruebas exclusivamente sintéticas, con transporte interceptado; no se envían correos reales.

Conflictos resueltos: se conserva autocomplete semántico por instrucción expresa; se usa sentence case en español y voz personal propia de un portfolio, frente a las recomendaciones genéricas de Title Case y segunda persona. No se añade analítica, CAPTCHA ni infraestructura especulativa.
