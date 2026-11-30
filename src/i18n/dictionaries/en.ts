import type { Dictionary } from "@/i18n/types";

const en: Dictionary = {
  meta: {
    title: "Andrés Quirós Rojas | Computer Engineering, TEC",
    description:
      "Portfolio of Andrés Quirós Rojas, Computer Engineering student at the Costa Rica Institute of Technology. Web development, Machine Learning and systems projects, plus certifications.",
    keywords: ["Andrés Quirós", "computer engineering", "TEC", "Costa Rica", "portfolio", "Next.js", "TypeScript", "Python", "Machine Learning", "IoT"],
  },
  nav: {
    sections: {
      work: "Projects",
      skills: "Skills",
      about: "Profile",
      certifications: "Certifications",
      github: "GitHub",
      contact: "Contact",
    },
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "Home",
  },
  hero: {
    role: "Computer Engineering student, Costa Rica Institute of Technology (TEC)",
    summary:
      "I have worked on software and web development, data and Machine Learning, compilers and embedded systems, and I'm also interested in cloud and applied AI. This site brings together that work, my certifications and the code on GitHub.",
    ctaProjects: "View projects",
    ctaCv: "Résumé",
    photoAlt: "Photo of Andrés Quirós Rojas",
    socialLabel: "Social and contact links",
  },
  projects: {
    title: "Projects",
    intro: "Every technical detail in this section comes from the code in the repositories.",
    otherTitle: "Other projects",
    openDemo: "Open demo",
    viewCode: "Code",
    cases: {
      klass: {
        name: "Klass",
        tagline: "School management platform for high schools and elementary schools, built as a team.",
        metricLabels: ["domain modules with import boundaries enforced by ESLint", "CI jobs: quality, dependencies and secrets"],
        facts: [
          {
            term: "What it is",
            description:
              "Web application that brings together enrollment, attendance, grades and communication with families, with role-based access. It is published on Vercel.",
          },
          {
            term: "Architecture",
            description: [
              "Modular monolith in Next.js: identity, academic, evaluation, reporting and billing, each with domain, application and infrastructure layers.",
              "Modules only talk through their public contract; ESLint (`no-restricted-imports`) blocks deep imports.",
              "Decisions documented in ADRs, such as using PostgreSQL on Supabase as the single data platform.",
            ],
          },
          {
            term: "Data",
            description: [
              "PostgreSQL 17 with versioned migrations (node-pg-migrate), seed data and a schema integration test.",
              "Local database with Docker Compose and credentials only through environment variables.",
            ],
          },
          {
            term: "Quality",
            description: [
              "GitHub Actions on every pull request: formatting, lint, typecheck, tests, build, dependency audit and secret scanning with gitleaks.",
              "Development by user stories (AG-001, AG-002…) with one branch per story.",
              "`AGENTS.md` and 7 skills with architecture, testing, multi-tenant security and i18n standards for working with AI agents.",
            ],
          },
        ],
        technologiesLabel: "Technologies",
      },
      vet: {
        name: "Veterinary management",
        tagline: "Team project for the Introduction to Web Development course, 2026.",
        metricLabels: [
          "roles: subscriber, veterinarian, front desk, client and SuperAdmin",
          "API endpoints in Next.js",
          "end-to-end specs with Playwright",
        ],
        facts: [
          {
            term: "What it is",
            description:
              "Web system for veterinary clinics with a public site, subscriber dashboard, veterinarian and front-desk modules, client portal and SuperAdmin.",
          },
          {
            term: "Features",
            description:
              "Appointment scheduling and time blocks, consultations with attachments, PDF prescriptions, vaccination records, notifications and account activation by email.",
          },
          {
            term: "Security",
            description: [
              "Role-based Firestore rules with custom claims that isolate each clinic's data (multi-tenant).",
              "Next.js proxy that verifies the session cookie before every protected page and applies a Content Security Policy with a nonce.",
            ],
          },
          {
            term: "Testing",
            description: "Unit tests with Vitest next to each component and end-to-end tests with Playwright on desktop and mobile.",
          },
        ],
        technologiesLabel: "Technologies",
        note: "The repository is private because it is a course project.",
      },
    },
    tiles: {
      monkey: {
        context: "Compilers and Interpreters course, TEC",
        summary: "Compiler for the Monkey language, from source code to execution.",
        highlights: [
          "Lexer and parser with ANTLR4; AST built with the Visitor pattern.",
          "Hierarchical symbol tables and type checking, with errors reported by line and column.",
          "Intermediate representation executed on a custom stack-based virtual machine.",
          "Alternative backend that emits CIL with `Reflection.Emit`.",
          "Desktop interface in Python and Tkinter connected to the compiler.",
        ],
      },
      ml: {
        context: "Personal Machine Learning project",
        summary: "Regression models that estimate math scores from student data.",
        highlights: [
          "Pipeline with `ColumnTransformer`, `StandardScaler` and `OneHotEncoder`.",
          "Linear regression vs. Random Forest with 5-fold cross-validation.",
          "Evaluation with R², MAE and RMSE; interpretation with SHAP.",
          "Streamlit dashboard and PDF reports with ReportLab.",
          "Tests with unittest running on GitHub Actions.",
        ],
      },
    },
    minor: {
      embedded: { name: "Embedded systems", summary: "Distance radar, web weather station with ESP32 and sound alarm." },
      fincaqr: { name: "FincaQR", summary: "Livestock management: animals, pregnancies, births, vaccines and herd statistics." },
      fittrack: { name: "FitTrack Diario", summary: "Tracks physical progress and activity with real-time statistics." },
      shopping: { name: "Shopping dashboard", summary: "Analysis and visualization of e-commerce shopping habits." },
      voice: { name: "Voice meeting minutes", summary: "Records meetings with speech recognition and generates reports." },
      timeIsMoney: { name: "Time is Money", summary: "Converts expenses into hours of work based on the user's rate." },
    },
  },
  skills: {
    title: "Technical skills",
    intro: "Grouped by area, with the project where I applied them.",
    evidenceLabel: { project: "Applied in:", certification: "Backed by:" },
    groups: {
      web: {
        title: "Web development",
        description:
          "Next.js (App Router, API routes, proxy), React, strict TypeScript, Tailwind CSS, Redux Toolkit, framework-free JavaScript.",
        evidence: ["Klass", "Veterinary management", "FincaQR"],
      },
      backend: {
        title: "Backend and data",
        description:
          "REST APIs, PostgreSQL with versioned migrations, Supabase, Firebase Auth and Firestore, role-based security rules, PDF generation and email delivery.",
        evidence: ["Klass", "Veterinary management", "FincaQR"],
      },
      architecture: {
        title: "Architecture",
        description: "Domain-based modular monolith, public contracts between modules, architecture decision records (ADR), Visitor pattern.",
        evidence: ["Klass", "MonkeyCompiler"],
      },
      testing: {
        title: "Testing and CI/CD",
        description:
          "Vitest, Playwright on desktop and mobile, unittest, GitHub Actions, dependency auditing, secret scanning with gitleaks, ESLint and Prettier.",
        evidence: ["Klass", "Veterinary management", "Students Performance"],
      },
      aiAgents: {
        title: "Working with AI agents",
        description:
          "Claude Code and GitHub Copilot guided by `AGENTS.md` and skills that define architecture, testing, security and code style.",
        evidence: ["Klass", "Veterinary management"],
      },
      ml: {
        title: "Machine Learning",
        description:
          "Python, Pandas, Scikit-learn (pipelines, cross-validation, regression), SHAP, Streamlit and Plotly. TensorFlow in the K-LAB Deep Learning certification.",
        evidence: ["Students Performance", "Shopping dashboard"],
      },
      compilers: {
        title: "Compilers and languages",
        description: "C# and .NET 8, ANTLR4, symbol tables, type checking, stack-based virtual machines, CIL. Also Java and C++.",
        evidence: ["MonkeyCompiler"],
      },
      embedded: {
        title: "Embedded systems",
        description: "Arduino, ESP32 and nRF5340: sensors, OLED displays, embedded web interfaces and serial communication.",
        evidence: ["Embedded Systems Projects"],
      },
      cloud: {
        title: "Cloud and security",
        description: "Azure, AWS and Azure Machine Learning fundamentals; cybersecurity and IoT security at certification level.",
        evidence: ["Microsoft, AWS and LinkedIn Learning certifications"],
      },
    },
  },
  about: {
    title: "Profile",
    paragraphs: [
      "I am a Computer Engineering student at the Costa Rica Institute of Technology. I enjoy building software end to end: designing the data model, writing the backend and the interface, testing it and automating its delivery. My training has covered several areas (web applications, compilers, Machine Learning, embedded systems), and I adapt to whatever each project needs.",
      "In this semester's projects I worked with user stories, feature branches, pull requests and continuous integration on GitHub Actions. I also learned to work with AI agents such as Claude Code and GitHub Copilot, using `AGENTS.md` files and skills that define each project's standards.",
      "I complement what I learn in my degree with certifications in cloud, AI, data and cybersecurity.",
    ],
    facts: [
      {
        label: "Education",
        lines: [
          { text: "Computer Engineering", emphasis: true },
          { text: "Costa Rica Institute of Technology, 2023 to present" },
        ],
      },
      { label: "Languages", lines: [{ text: "Spanish (native), English A2/B1" }] },
      { label: "Location", lines: [{ text: "San Carlos, Costa Rica" }] },
      {
        label: "Volunteering",
        lines: [{ text: "International volunteer, FISU World University Cycling Championship 2024" }],
      },
    ],
  },
  certifications: {
    title: "Certifications",
    intro: "Select one to view the certificate (most were issued in Spanish).",
    showMore: "Show the other {count}",
    showLess: "Show less",
    close: "Close",
    items: {
      azureAiEssentials: "Microsoft Azure AI Essentials",
      aws: "Amazon Web Services for IT professionals",
      azureMl: "Azure: Essential Machine Learning and AI",
      medicalImaging: "Medical image processing with Deep Learning",
      pythonData: "Advanced Python for Data Scientists",
      dataAnalysis: "Professional fundamentals of data analysis",
      genAi: "Productivity with Generative AI",
      cybersecurity: "Practical cybersecurity for IT professionals",
      webServices: "Web Services fundamentals",
      iotProduct: "IoT Product Security",
      iotSecuring: "Securing the IoT: Security Risks",
      wordpressRest: "WordPress: REST API",
      pythonAdvanced: "Advanced Python",
      pythonAdvanced2: "Advanced Python 2",
      github: "Complete GitHub",
      compdes: "Participant at COMPDES 2025",
      fisu: "Volunteer at the World University Cycling Championship",
      softSkills: "Soft skills and leadership",
    },
  },
  github: {
    title: "GitHub",
    intro: "Repositories with recent activity, loaded live.",
    profileButton: "@AnQuiro20",
    chartAlt: "AnQuiro20's GitHub contribution chart",
    fallbackTitle: "See all my repositories",
    fallbackDescription: "Open my GitHub profile to see the code and recent activity.",
    stars: "stars",
    loading: "Loading repositories",
  },
  contact: {
    title: "Let's talk",
    lead: "If you would like to know more about a project or discuss an internship opportunity, send me a message.",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    submit: "Send message",
    sending: "Sending…",
    copyEmail: "Copy email",
    copied: "Email copied",
    invalid: "Please check the highlighted fields.",
    success: "Message sent. I will get back to you soon.",
    error: "The message could not be sent. Write to me directly at {email}",
  },
  footer: {
    location: "San Carlos, Costa Rica",
    backToTop: "Back to top",
  },
};

export default en;
