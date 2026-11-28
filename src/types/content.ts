/**
 * Tipos de los datos que NO dependen del idioma (URLs, imágenes, tecnologías,
 * cifras). El texto traducible vive en src/i18n/dictionaries.
 */

export type CaseId = "klass" | "vet";
export type TileId = "monkey" | "ml";
export type MinorProjectId = "embedded" | "fincaqr" | "fittrack" | "shopping" | "voice" | "timeIsMoney";
export type SkillId =
  | "web"
  | "backend"
  | "architecture"
  | "testing"
  | "aiAgents"
  | "ml"
  | "compilers"
  | "embedded"
  | "cloud";
export type CertificationId =
  | "azureAiEssentials"
  | "aws"
  | "azureMl"
  | "medicalImaging"
  | "pythonData"
  | "dataAnalysis"
  | "genAi"
  | "cybersecurity"
  | "webServices"
  | "iotProduct"
  | "iotSecuring"
  | "wordpressRest"
  | "pythonAdvanced"
  | "pythonAdvanced2"
  | "github"
  | "compdes"
  | "fisu"
  | "softSkills";

export type SectionId = "work" | "skills" | "about" | "certifications" | "github" | "contact";

export interface ExternalLink {
  label: string;
  href: string;
}

export type CaseTheme = "forest" | "sage";
export type TileTheme = "ink" | "sky";
export type EvidenceKind = "project" | "certification";

export interface CaseStudyData {
  id: CaseId;
  theme: CaseTheme;
  /** Cifras verificadas; sus etiquetas están en el diccionario, en el mismo orden. */
  metricValues: string[];
  technologies: string[];
  demo?: ExternalLink;
  repository?: string;
}

export interface ProjectTileData {
  id: TileId;
  name: string;
  theme: TileTheme;
  technologies: string[];
  repository: string;
}

export interface MinorProjectData {
  id: MinorProjectId;
  technologies: string[];
  repository: string;
}

export interface SkillGroupData {
  id: SkillId;
  evidenceKind: EvidenceKind;
}

export interface CertificationData {
  id: CertificationId;
  /** Nombres propios de las entidades emisoras; se unen con Intl.ListFormat. */
  issuers: string[];
  year: number;
  /** Ruta dentro de /public. */
  image: string;
  featured: boolean;
}

export interface GitHubRepo {
  id: number;
  name: string;
  url: string;
  description: string;
  language: string | null;
  stars: number;
  pushedAt: string;
}
