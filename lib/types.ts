export type Stat = { value: string; label: string };

export type SystemDiagram = {
  inputs: string[];
  core: string;
  outputs: string[];
  caption: string;
};

export type Intro = {
  name: string;
  title: string;
  headline: string;
  headlineAccent: string;
  tagline: string;
  status: string;
  diagram: SystemDiagram | null;
  summary: string;
  yearsExperience: string;
  highlights: string[];
  focus: string[];
  approach: string;
  stats: Stat[];
  domains: string[];
};

export type ContactInfo = {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  pitch: string;
  services: string[];
};

export type Job = {
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string[];
  projects: string[];
};

export type ExperienceData = {
  jobs: Job[];
  progression: string;
};

export type Project = {
  name: string;
  company?: string;
  category?: string;
  featured?: boolean;
  tagline: string;
  tech: string;
  bullets: string[];
};

export type SkillCategory = { title: string; items: string[] };

export type TechStacks = {
  primary: string[];
  categories: SkillCategory[];
};
