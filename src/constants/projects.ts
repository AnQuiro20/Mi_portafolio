import type { CaseStudyData, MinorProjectData, ProjectTileData } from "@/types/content";

/**
 * Datos de proyectos que no dependen del idioma. Cada cifra está verificada
 * contra el código de su repositorio; si un proyecto cambia, actualiza aquí.
 */

export const CASE_STUDIES: CaseStudyData[] = [
  {
    id: "klass",
    theme: "forest",
    metricValues: ["5", "3"],
    technologies: ["Next.js", "TypeScript (strict)", "PostgreSQL", "Supabase", "Docker", "GitHub Actions", "Vercel"],
    demo: { label: "klass-tec.vercel.app", href: "https://klass-tec.vercel.app/" },
    repository: "https://github.com/AnQuiro20/Sistema-Mep",
  },
  {
    id: "vet",
    theme: "sage",
    metricValues: ["5", "49", "107"],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Redux Toolkit",
      "Firebase Auth",
      "Firestore",
      "firebase-admin",
      "pdf-lib",
      "Nodemailer",
    ],
  },
];

export const PROJECT_TILES: ProjectTileData[] = [
  {
    id: "monkey",
    name: "MonkeyCompiler",
    theme: "ink",
    technologies: ["C#", ".NET 8", "ANTLR4", "Python"],
    repository: "https://github.com/AnQuiro20/MonkeyCompiler",
  },
  {
    id: "ml",
    name: "Students Performance",
    theme: "sky",
    technologies: ["Python", "Scikit-learn", "SHAP", "Streamlit", "Plotly"],
    repository: "https://github.com/AnQuiro20/students-performance-ml-dashboard",
  },
];

export const MINOR_PROJECTS: MinorProjectData[] = [
  {
    id: "embedded",
    technologies: ["C/C++", "Arduino", "ESP32", "nRF5340"],
    repository: "https://github.com/AnQuiro20/embedded-projects",
  },
  { id: "fincaqr", technologies: ["JavaScript", "Supabase"], repository: "https://github.com/AnQuiro20/FincaQR" },
  {
    id: "fittrack",
    technologies: ["JavaScript", "Firebase", "Firestore"],
    repository: "https://github.com/AnQuiro20/FitTrack",
  },
  {
    id: "shopping",
    technologies: ["Python", "Streamlit", "Pandas", "Plotly"],
    repository: "https://github.com/AnQuiro20/Dashboard-de-compras-online",
  },
  {
    id: "voice",
    technologies: ["Python", "SpeechRecognition"],
    repository: "https://github.com/AnQuiro20/Meeting-Recording-System-with-Voice-Recognition",
  },
  {
    id: "timeIsMoney",
    technologies: ["JavaScript", "Canvas API", "LocalStorage"],
    repository: "https://github.com/AnQuiro20/Time-is-Money-Prototipo",
  },
];
