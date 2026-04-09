export type Locale = "tr" | "en";

export type PageId = "home" | ProjectSlug;

export type ProjectSlug = "nexusroute" | "stokchu" | "ft-transcendence";

export interface LocalizedString {
  en: string;
  tr: string;
}

export interface LocalizedList {
  en: string[];
  tr: string[];
}

export interface GalleryAsset {
  type: "image" | "video" | "diagram";
  src: string;
  poster?: string;
  mimeType?: string;
  alt: LocalizedString;
  caption: LocalizedString;
  sourceNote: string;
  masked?: boolean;
}

export interface ProjectLink {
  label: LocalizedString;
  href: string;
  external?: boolean;
  style?: "primary" | "secondary" | "ghost";
}

export interface Metric {
  label: LocalizedString;
  value: LocalizedString;
}

export interface ProjectFeature {
  title: LocalizedString;
  description: LocalizedString;
}

export interface WorkflowStep {
  title: LocalizedString;
  description: LocalizedString;
}

export interface ProjectSection {
  title: LocalizedString;
  body: LocalizedList;
}

export interface Project {
  slug: ProjectSlug;
  title: string;
  year: string;
  featured: boolean;
  privacyMode: "public" | "private-anonymized";
  tag: LocalizedString;
  summary: LocalizedString;
  impact: LocalizedString;
  role: LocalizedString;
  status: LocalizedString;
  stack: string[];
  links: ProjectLink[];
  metrics: Metric[];
  gallery: GalleryAsset[];
  features: ProjectFeature[];
  workflow: WorkflowStep[];
  architecture: ProjectSection[];
  evidence: LocalizedList;
}

export interface ArchiveProject {
  title: string;
  year: string;
  stack: string[];
  href: string;
  summary: LocalizedString;
  media?: {
    src: string;
    alt: LocalizedString;
  };
  terminalLabel: LocalizedString;
  terminalLines: string[];
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: LocalizedString;
  bullets: LocalizedList;
}

export interface SkillCluster {
  title: LocalizedString;
  items: string[];
}
