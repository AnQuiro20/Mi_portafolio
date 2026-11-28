import type { SkillGroupData } from "@/types/content";

/** Orden de los grupos de habilidades. El texto está en el diccionario. */
export const SKILL_GROUPS: SkillGroupData[] = [
  { id: "web", evidenceKind: "project" },
  { id: "backend", evidenceKind: "project" },
  { id: "architecture", evidenceKind: "project" },
  { id: "testing", evidenceKind: "project" },
  { id: "aiAgents", evidenceKind: "project" },
  { id: "ml", evidenceKind: "project" },
  { id: "compilers", evidenceKind: "project" },
  { id: "embedded", evidenceKind: "project" },
  { id: "cloud", evidenceKind: "certification" },
];
