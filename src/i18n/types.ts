import type {
  CaseId,
  CertificationId,
  EvidenceKind,
  MinorProjectId,
  SectionId,
  SkillId,
  TileId,
} from "@/types/content";

/**
 * Texto con fragmentos entre `backticks`, que se muestran como código en línea
 * (ver components/ui/RichText).
 */
export type RichText = string;

/**
 * Los diccionarios se pasan de Server a Client Components, así que solo
 * contienen datos serializables (nada de funciones). Los valores dinámicos usan
 * marcadores como {count}, que se reemplazan con lib/format.
 */
export interface CaseFact {
  term: string;
  description: RichText | RichText[];
}

export interface CaseStudyCopy {
  name: string;
  tagline: string;
  /** Mismo orden que metricValues en constants/projects. */
  metricLabels: string[];
  facts: CaseFact[];
  technologiesLabel: string;
  note?: string;
}

export interface ProjectTileCopy {
  context: string;
  summary: string;
  highlights: RichText[];
}

export interface MinorProjectCopy {
  name: string;
  summary: string;
}

export interface SkillGroupCopy {
  title: string;
  description: RichText;
  evidence: string[];
}

export interface ProfileFact {
  label: string;
  lines: { text: string; emphasis?: boolean }[];
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    sections: Record<SectionId, string>;
    language: string;
    openMenu: string;
    closeMenu: string;
    home: string;
  };
  hero: {
    role: string;
    summary: string;
    ctaProjects: string;
    ctaCv: string;
    photoAlt: string;
    socialLabel: string;
  };
  projects: {
    title: string;
    intro: string;
    otherTitle: string;
    openDemo: string;
    viewCode: string;
    cases: Record<CaseId, CaseStudyCopy>;
    tiles: Record<TileId, ProjectTileCopy>;
    minor: Record<MinorProjectId, MinorProjectCopy>;
  };
  skills: {
    title: string;
    intro: string;
    evidenceLabel: Record<EvidenceKind, string>;
    groups: Record<SkillId, SkillGroupCopy>;
  };
  about: {
    title: string;
    paragraphs: RichText[];
    facts: ProfileFact[];
  };
  certifications: {
    title: string;
    intro: string;
    /** Usa {count}. */
    showMore: string;
    showLess: string;
    close: string;
    items: Record<CertificationId, string>;
  };
  github: {
    title: string;
    intro: string;
    profileButton: string;
    chartAlt: string;
    fallbackTitle: string;
    fallbackDescription: string;
    stars: string;
    loading: string;
  };
  contact: {
    title: string;
    lead: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    submit: string;
    sending: string;
    copyEmail: string;
    copied: string;
    invalid: string;
    success: string;
    /** Usa {email}. */
    error: string;
  };
  footer: {
    location: string;
    backToTop: string;
  };
}
