import type { Dictionary } from "@/i18n/types";

const es: Dictionary = {
  meta: {
    title: "Andrés Quirós Rojas | Ingeniería en Computación, TEC",
    description:
      "Portafolio de Andrés Quirós Rojas, estudiante de Ingeniería en Computación en el Tecnológico de Costa Rica. Proyectos de desarrollo web, Machine Learning y sistemas, y certificaciones.",
    keywords: ["Andrés Quirós", "ingeniería en computación", "TEC", "Costa Rica", "portafolio", "Next.js", "TypeScript", "Python", "Machine Learning", "IoT"],
  },
  nav: {
    sections: {
      work: "Proyectos",
      skills: "Habilidades",
      about: "Perfil",
      certifications: "Certificaciones",
      github: "GitHub",
      contact: "Contacto",
    },
    language: "Idioma",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    home: "Inicio",
  },
  hero: {
    role: "Estudiante de Ingeniería en Computación, Tecnológico de Costa Rica",
    summary:
      "He trabajado en desarrollo de software y web, datos y Machine Learning, compiladores y sistemas embebidos, y me interesan también el cloud y la IA aplicada. Aquí reúno ese trabajo, mis certificaciones y el código en GitHub.",
    ctaProjects: "Ver proyectos",
    ctaCv: "CV",
    photoAlt: "Foto de Andrés Quirós Rojas",
    socialLabel: "Redes y contacto",
  },
  projects: {
    title: "Proyectos",
    intro: "Cada dato técnico de esta sección sale del código de los repositorios.",
    otherTitle: "Otros proyectos",
    openDemo: "Abrir demo",
    viewCode: "Código",
    cases: {
      klass: {
        name: "Klass",
        tagline: "Plataforma de gestión escolar para colegios y escuelas, desarrollada en equipo.",
        metricLabels: [
          "módulos de dominio con límites de importación verificados por ESLint",
          "jobs de CI: calidad, dependencias y secretos",
        ],
        facts: [
          {
            term: "Qué es",
            description:
              "Aplicación web que reúne matrícula, asistencia, calificaciones y comunicación con las familias, con acceso por roles. Está publicada en Vercel.",
          },
          {
            term: "Arquitectura",
            description: [
              "Monolito modular en Next.js: identidad, académico, evaluación, reportes y facturación, cada uno con capas de dominio, aplicación e infraestructura.",
              "Los módulos solo se comunican por su contrato público; ESLint (`no-restricted-imports`) bloquea las importaciones profundas.",
              "Decisiones documentadas en ADRs, como el uso de PostgreSQL en Supabase como única plataforma de datos.",
            ],
          },
          {
            term: "Datos",
            description: [
              "PostgreSQL 17 con migraciones versionadas (node-pg-migrate), datos semilla y una prueba de integración del esquema.",
              "Base de datos local con Docker Compose y credenciales solo por variables de entorno.",
            ],
          },
          {
            term: "Calidad",
            description: [
              "GitHub Actions en cada pull request: formato, lint, typecheck, pruebas, build, auditoría de dependencias y detección de secretos con gitleaks.",
              "Desarrollo por historias de usuario (AG-001, AG-002…) con una rama por historia.",
              "`AGENTS.md` y 7 skills con estándares de arquitectura, pruebas, seguridad multi-tenant e i18n para trabajar con agentes de IA.",
            ],
          },
        ],
        technologiesLabel: "Tecnologías",
      },
      vet: {
        name: "Gestión veterinaria",
        tagline: "Proyecto en equipo del curso Introducción al Desarrollo de Páginas Web, 2026.",
        metricLabels: [
          "roles: suscriptor, veterinario, secretaría, cliente y SuperAdmin",
          "endpoints de API en Next.js",
          "specs end-to-end con Playwright",
        ],
        facts: [
          {
            term: "Qué es",
            description:
              "Sistema web para clínicas veterinarias con sitio público, panel de suscriptor, módulos de veterinario y secretaría, portal de clientes y SuperAdmin.",
          },
          {
            term: "Funciones",
            description:
              "Agenda de citas y bloqueos de horario, consultas con archivos adjuntos, recetas en PDF, control de vacunas, notificaciones y activación de cuentas por correo.",
          },
          {
            term: "Seguridad",
            description: [
              "Reglas de Firestore por rol con custom claims, que aíslan los datos de cada clínica (multi-tenant).",
              "Proxy de Next.js que verifica la cookie de sesión antes de cada página protegida y aplica Content Security Policy con nonce.",
            ],
          },
          {
            term: "Pruebas",
            description:
              "Pruebas unitarias con Vitest junto a cada componente y pruebas end-to-end con Playwright en escritorio y móvil.",
          },
        ],
        technologiesLabel: "Tecnologías",
        note: "El repositorio es privado por ser un proyecto de curso.",
      },
    },
    tiles: {
      monkey: {
        context: "Curso de Compiladores e Intérpretes, TEC",
        summary: "Compilador para el lenguaje Monkey, desde el código fuente hasta la ejecución.",
        highlights: [
          "Lexer y parser con ANTLR4; AST construido con el patrón Visitor.",
          "Tablas de símbolos jerárquicas y verificación de tipos, con errores por línea y columna.",
          "Representación intermedia ejecutada en una máquina virtual de pila propia.",
          "Backend alternativo que genera CIL con `Reflection.Emit`.",
          "Interfaz de escritorio en Python y Tkinter conectada al compilador.",
        ],
      },
      ml: {
        context: "Proyecto personal de Machine Learning",
        summary: "Modelos de regresión que estiman la nota de matemáticas a partir de datos de estudiantes.",
        highlights: [
          "Pipeline con `ColumnTransformer`, `StandardScaler` y `OneHotEncoder`.",
          "Regresión lineal frente a Random Forest con validación cruzada de 5 particiones.",
          "Evaluación con R², MAE y RMSE; interpretación con SHAP.",
          "Dashboard en Streamlit y reportes PDF con ReportLab.",
          "Pruebas con unittest ejecutadas en GitHub Actions.",
        ],
      },
    },
    minor: {
      embedded: {
        name: "Sistemas embebidos",
        summary: "Radar de distancia, estación meteorológica web con ESP32 y alarma por sonido.",
      },
      fincaqr: {
        name: "FincaQR",
        summary: "Gestión de ganado: animales, preñeces, partos, vacunas y estadísticas del hato.",
      },
      fittrack: {
        name: "FitTrack Diario",
        summary: "Registro de progreso físico y actividad con estadísticas en tiempo real.",
      },
      shopping: { name: "Dashboard de compras", summary: "Análisis y visualización de hábitos de compra en e-commerce." },
      voice: { name: "Minutas por voz", summary: "Registro de reuniones con reconocimiento de voz y reportes." },
      timeIsMoney: { name: "Time is Money", summary: "Convierte gastos en horas de trabajo según la tarifa del usuario." },
    },
  },
  skills: {
    title: "Habilidades técnicas",
    intro: "Agrupadas por área, con el proyecto donde las apliqué.",
    evidenceLabel: { project: "Aplicado en:", certification: "Respaldado por:" },
    groups: {
      web: {
        title: "Desarrollo web",
        description:
          "Next.js (App Router, rutas de API, proxy), React, TypeScript estricto, Tailwind CSS, Redux Toolkit, JavaScript sin frameworks.",
        evidence: ["Klass", "Gestión veterinaria", "FincaQR"],
      },
      backend: {
        title: "Backend y datos",
        description:
          "APIs REST, PostgreSQL con migraciones versionadas, Supabase, Firebase Auth y Firestore, reglas de seguridad por rol, generación de PDF y envío de correos.",
        evidence: ["Klass", "Gestión veterinaria", "FincaQR"],
      },
      architecture: {
        title: "Arquitectura",
        description:
          "Monolito modular por dominios, contratos públicos entre módulos, registros de decisiones (ADR), patrón Visitor.",
        evidence: ["Klass", "MonkeyCompiler"],
      },
      testing: {
        title: "Pruebas y CI/CD",
        description:
          "Vitest, Playwright en escritorio y móvil, unittest, GitHub Actions, auditoría de dependencias, detección de secretos con gitleaks, ESLint y Prettier.",
        evidence: ["Klass", "Gestión veterinaria", "Students Performance"],
      },
      aiAgents: {
        title: "Trabajo con agentes de IA",
        description:
          "Claude Code y GitHub Copilot guiados por `AGENTS.md` y skills que definen arquitectura, pruebas, seguridad y estilo de código.",
        evidence: ["Klass", "Gestión veterinaria"],
      },
      ml: {
        title: "Machine Learning",
        description:
          "Python, Pandas, Scikit-learn (pipelines, validación cruzada, regresión), SHAP, Streamlit y Plotly. TensorFlow en la certificación de Deep Learning de K-LAB.",
        evidence: ["Students Performance", "Dashboard de compras"],
      },
      compilers: {
        title: "Compiladores y lenguajes",
        description:
          "C# y .NET 8, ANTLR4, tablas de símbolos, verificación de tipos, máquinas virtuales de pila, CIL. También Java y C++.",
        evidence: ["MonkeyCompiler"],
      },
      embedded: {
        title: "Sistemas embebidos",
        description: "Arduino, ESP32 y nRF5340: sensores, pantallas OLED, interfaces web embebidas y comunicación serial.",
        evidence: ["Embedded Systems Projects"],
      },
      cloud: {
        title: "Cloud y seguridad",
        description:
          "Fundamentos de Azure, AWS y Azure Machine Learning; ciberseguridad e IoT security a nivel de certificación.",
        evidence: ["Certificaciones de Microsoft, AWS y LinkedIn Learning"],
      },
    },
  },
  about: {
    title: "Perfil",
    paragraphs: [
      "Soy estudiante de Ingeniería en Computación en el Tecnológico de Costa Rica. Disfruto construir software de punta a punta: diseñar el modelo de datos, escribir el backend y la interfaz, probarlo y automatizar su entrega. Mi formación ha cubierto varias áreas (aplicaciones web, compiladores, Machine Learning, sistemas embebidos) y me adapto a lo que pida cada proyecto.",
      "En los proyectos de este semestre trabajé con historias de usuario, ramas por funcionalidad, pull requests e integración continua en GitHub Actions. También aprendí a trabajar con agentes de IA como Claude Code y GitHub Copilot, usando archivos `AGENTS.md` y skills que definen los estándares de cada proyecto.",
      "Complemento lo que aprendo en la carrera con certificaciones en cloud, IA, datos y ciberseguridad.",
    ],
    facts: [
      {
        label: "Formación",
        lines: [
          { text: "Ingeniería en Computación", emphasis: true },
          { text: "Tecnológico de Costa Rica, 2023 a la actualidad" },
        ],
      },
      { label: "Idiomas", lines: [{ text: "Español nativo, inglés A2/B1" }] },
      { label: "Ubicación", lines: [{ text: "San Carlos, Costa Rica" }] },
      {
        label: "Voluntariado",
        lines: [{ text: "Voluntario internacional, Campeonato Mundial Universitario de Ciclismo FISU 2024" }],
      },
    ],
  },
  certifications: {
    title: "Certificaciones",
    intro: "Selecciona una para ver el certificado.",
    showMore: "Ver las {count} restantes",
    showLess: "Ver menos",
    close: "Cerrar",
    items: {
      azureAiEssentials: "Microsoft Azure AI Essentials",
      aws: "Amazon Web Services para profesionales IT",
      azureMl: "Azure: Machine Learning e IA esencial",
      medicalImaging: "Imágenes médicas con Deep Learning",
      pythonData: "Python para Data Scientist avanzado",
      dataAnalysis: "Fundamentos profesionales del análisis de datos",
      genAi: "Productividad con IA Generativa",
      cybersecurity: "Ciberseguridad práctica para profesionales IT",
      webServices: "Fundamentos de Servicios Web",
      iotProduct: "IoT Product Security",
      iotSecuring: "Securing the IoT: Security Risks",
      wordpressRest: "WordPress: REST API",
      pythonAdvanced: "Python avanzado",
      pythonAdvanced2: "Python avanzado 2",
      github: "GitHub completo",
      compdes: "Participación en COMPDES 2025",
      fisu: "Voluntariado en el Mundial Universitario de Ciclismo",
      softSkills: "Habilidades blandas y liderazgo",
    },
  },
  github: {
    title: "GitHub",
    intro: "Repositorios con actividad reciente, cargados en vivo.",
    profileButton: "@AnQuiro20",
    chartAlt: "Gráfico de contribuciones de AnQuiro20 en GitHub",
    fallbackTitle: "Ver todos mis repositorios",
    fallbackDescription: "Abre mi perfil de GitHub para ver el código y la actividad reciente.",
    stars: "estrellas",
    loading: "Cargando repositorios",
  },
  contact: {
    title: "Hablemos",
    lead: "Si quieres saber más de algún proyecto o hablar de una oportunidad de práctica profesional, escríbeme.",
    nameLabel: "Nombre",
    emailLabel: "Correo",
    messageLabel: "Mensaje",
    submit: "Enviar mensaje",
    sending: "Enviando…",
    copyEmail: "Copiar correo",
    copied: "Correo copiado",
    invalid: "Revisa los campos marcados.",
    success: "Mensaje enviado. Te responderé pronto.",
    error: "Hubo un error al enviar. Escríbeme directo a {email}",
  },
  footer: {
    location: "San Carlos, Costa Rica",
    backToTop: "Volver arriba",
  },
};

export default es;
