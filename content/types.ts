export type SkillStatus = "applied" | "studied";

export type ProjectSlug = "olist" | "bcb";

export interface ProjectSummary {
  slug: ProjectSlug;
  kicker: string;
  title: string;
  summary: string;
  facts: { label: string; text: string }[];
  stack: string[];
  repo: string;
}

export interface Reading {
  title: string;
  author: string;
  note?: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  skipLink: string;
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
    cv: string;
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    switchLanguage: string;
    languageName: string;
  };
  hero: {
    name: string;
    eyebrow: string;
    title: string;
    lead: string;
    ctaProjects: string;
    ctaCv: string;
    ctaContact: string;
    stackLabel: string;
    stack: string[];
    credential: { label: string; title: string; verify: string };
    trace: { label: string; stages: { name: string; note: string }[] };
  };
  projects: {
    eyebrow: string;
    title: string;
    lead: string;
    caseStudy: string;
    repo: string;
    items: ProjectSummary[];
  };
  skills: {
    eyebrow: string;
    title: string;
    lead: string;
    legendApplied: string;
    legendStudied: string;
    statusApplied: string;
    statusStudied: string;
    groups: {
      domain: string;
      items: { name: string; status: SkillStatus }[];
      context: string;
    }[];
  };
  education: {
    eyebrow: string;
    title: string;
    degree: { label: string; title: string; detail: string };
    certificate: {
      label: string;
      title: string;
      issuer: string;
      date: string;
      verifyUrl: string;
      verifyCta: string;
      imageAlt: string;
      coursesLabel: string;
      courses: { title: string; date: string; verifyUrl: string }[];
      verify: string;
    };
    experience: { label: string; title: string; org: string; period: string; detail: string };
    learning: { label: string; text: string };
    readings: { title: string; items: Reading[] };
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    photoAlt: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    email: string;
    linkedin: string;
    github: string;
    cv: string;
  };
  footer: { tagline: string };
  caseStudy: {
    back: string;
    repo: string;
    sections: string;
    diagramTitle: string;
    diagramHint: string;
    diagramOrchestration: string;
    nextProject: string;
  };
  external: string;
}
