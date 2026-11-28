export type Language = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export type ProjectCategory = 'fullstack' | 'ai-automation' | 'systems-3d';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  clientOrContext: LocalizedText;
  problem: LocalizedText;
  architectureSummary: LocalizedText;
  solution: LocalizedText;
  impactMetrics: ProjectMetric[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface BusinessService {
  id: string;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  estimatedTimeline: LocalizedText;
}

export interface SkillGroup {
  category: LocalizedText;
  items: string[];
}

export interface ProfileData {
  fullName: string;
  brandName: string;
  headline: LocalizedText;
  executiveSummary: LocalizedText;
  availabilityLabel: LocalizedText;
  location: string;
  email: string;
  socials: {
    github: string;
    linkedin: string;
  };
  keyStats: {
    value: string;
    label: LocalizedText;
  }[];
  skills: SkillGroup[];
}