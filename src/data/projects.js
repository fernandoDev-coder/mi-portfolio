// Only verified destinations belong here. Private repositories are explicitly marked.
export const projects = [
  {
    id: 'webcraft', name: 'Webcraft Guard', featured: true,
    technologies: ['Agent skills', 'Codex', 'Playwright', 'Lighthouse'],
    es: {
      category: 'Diseño y calidad web', status: 'Herramienta propia en evolución',
      title: 'Dar criterio al desarrollo con agentes.',
      problem: 'Generar una web no basta: necesita identidad, una experiencia coherente y comprobaciones reales.',
      solution: 'Una skill propia que guía a agentes de programación desde el diseño y la arquitectura hasta la optimización, las pruebas de navegador y la revisión de calidad.',
      focus: 'Diseño con intención. Verificación con evidencia.',
    },
    en: {
      category: 'Web design & quality', status: 'Own tool, evolving',
      title: 'Bring judgement to agent-assisted development.',
      problem: 'Generating a website is only the start: it needs identity, a coherent experience and real verification.',
      solution: 'My own skill guides coding agents through design and architecture, optimization, browser testing and quality review.',
      focus: 'Intentional design. Evidence-based verification.',
    },
  },
  {
    id: 'clipradar', name: 'ClipRadar', featured: true,
    technologies: ['Python', 'Remotion', 'Kokoro', 'FFmpeg', 'Whisper', 'YouTube API'],
    es: {
      category: 'Automatización audiovisual', status: 'Funcional, en desarrollo',
      title: 'Conectar todo un flujo de producción.',
      problem: 'Voz, transcripción, montaje y publicación suelen vivir en herramientas y pasos separados.',
      solution: 'Un pipeline en Python y Remotion integra voz con Kokoro, transcripción con Whisper, procesamiento con FFmpeg y publicación mediante la API de YouTube.',
      focus: 'De tareas aisladas a un proceso reproducible.',
    },
    en: {
      category: 'Audiovisual automation', status: 'Functional, in development',
      title: 'Connect an entire production workflow.',
      problem: 'Voice, transcription, editing and publishing often sit in separate tools and manual steps.',
      solution: 'A Python and Remotion pipeline connects Kokoro voice generation, Whisper transcription, FFmpeg processing and publishing through the YouTube API.',
      focus: 'From isolated tasks to a repeatable process.',
    },
  },
  {
    id: 'ecommerce', name: 'E-commerce redesign', technologies: [],
    es: { category: 'Experiencia de compra', status: 'Prototipo independiente', title: 'Un catálogo más fácil de explorar.', problem: 'Ayudar a encontrar y comparar productos en una tienda especializada.', solution: 'Prototipo centrado en navegación, buscador, estructura del catálogo y presentación de producto. No es un encargo contratado.', pending: 'Tecnologías pendientes de documentar.' },
    en: { category: 'Shopping experience', status: 'Independent prototype', title: 'A catalogue that is easier to explore.', problem: 'Help people find and compare products in a specialist store.', solution: 'A prototype focused on navigation, search, catalogue structure and product presentation. It is not a commissioned client project.', pending: 'Technologies yet to be documented.' },
  },
  {
    id: 'local-business', name: 'Local Business Landing Page', technologies: [],
    es: { category: 'Web para negocios', status: 'Propuesta comercial', title: 'De conocer un negocio a reservar.', problem: 'Reunir la información que necesita un cliente local antes de dar el siguiente paso.', solution: 'Prototipo responsive con información comercial, enfoque en conversión y posicionamiento local, y conexión prevista con una plataforma externa de reservas.', pending: 'Tecnologías y plataforma de reservas pendientes de documentar.' },
    en: { category: 'Websites for businesses', status: 'Commercial proposal', title: 'From discovering a business to booking.', problem: 'Bring together the information a local customer needs before taking the next step.', solution: 'A responsive prototype with business information, conversion and local search considerations, and a planned connection to an external booking platform.', pending: 'Technologies and booking platform yet to be documented.' },
  },
  {
    id: 'terradata', name: 'TerraData', technologies: ['TypeScript'],
    href: 'https://github.com/fernandoDev-coder/TerraData.git', private: true,
    es: { category: 'Datos y organización', status: 'Proyecto propio · repositorio privado', title: 'La información, en un mismo espacio.', problem: 'Centralizar datos, documentación y recursos de análisis.', solution: 'Un espacio de trabajo que reúne estos recursos con una arquitectura centrada en la estructura y la organización de la información.' },
    en: { category: 'Data & organization', status: 'Own project · private repository', title: 'Information in one workspace.', problem: 'Centralize data, documentation and analysis resources.', solution: 'A workspace that brings these resources together through an architecture centred on structured, organized information.' },
  },
  {
    id: 'takeyourseat', name: 'TakeYourSeat', technologies: ['PHP', 'Laravel', 'MySQL', 'Blade', 'Bootstrap', 'JavaScript'],
    href: 'https://github.com/fernandoDev-coder/proyecto-final.git',
    es: { category: 'Aplicación web', status: 'Proyecto académico', title: 'Una experiencia unificada para ir al cine.', problem: 'La reserva de entradas se fragmenta entre distintas cadenas de cine.', solution: 'Plataforma con selección de asientos, reservas y administración, con un modelo relacional y una arquitectura concebida para incorporar nuevos cines.' },
    en: { category: 'Web application', status: 'Academic project', title: 'A unified cinema booking experience.', problem: 'Ticket booking is fragmented across different cinema chains.', solution: 'A platform with seat selection, bookings and administration, using a relational model and an architecture designed to add further cinemas.' },
  },
]
