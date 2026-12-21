import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Intro, ContactInfo, ExperienceData, Job, Project, TechStacks, Stat, SkillCategory } from './types';

const contentDir = path.join(process.cwd(), 'content');

function readFile(name: string) {
  const filePath = path.join(contentDir, `${name}.md`);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return matter(raw);
}

const asStrings = (value: unknown): string[] =>
  Array.isArray(value) ? value.map((v) => String(v)) : [];

export function getIntro(): Intro {
  const { data } = readFile('intro');
  return {
    name: data.name as string,
    title: data.title as string,
    headline: (data.headline as string) || '',
    headlineAccent: (data.headline_accent as string) || '',
    tagline: data.tagline as string,
    status: (data.status as string) || '',
    diagram: data.diagram
      ? {
          inputs: asStrings(data.diagram.inputs),
          core: String(data.diagram.core ?? ''),
          outputs: asStrings(data.diagram.outputs),
          caption: String(data.diagram.caption ?? ''),
        }
      : null,
    summary: data.summary as string,
    yearsExperience: String(data.years_experience ?? ''),
    highlights: asStrings(data.highlights),
    focus: asStrings(data.focus),
    approach: (data.approach as string) || '',
    stats: ((data.stats || []) as Stat[]).map((s) => ({ value: String(s.value), label: s.label })),
    domains: asStrings(data.domains),
  };
}

export function getContact(): ContactInfo {
  const { data } = readFile('contact');
  return {
    email: data.email as string,
    phone: (data.phone as string) || '',
    linkedin: data.linkedin as string,
    github: data.github as string,
    pitch: (data.pitch as string) || '',
    services: asStrings(data.services),
  };
}

export function getExperience(): ExperienceData {
  const { data } = readFile('experience');
  const jobs = ((data.jobs || []) as Job[]).map((job) => ({
    ...job,
    bullets: asStrings(job.bullets),
    projects: asStrings(job.projects),
  }));
  return { jobs, progression: (data.progression as string) || '' };
}

function readProjects(name: string): Project[] {
  const { data } = readFile(name);
  return ((data.projects || []) as Project[]).map((p) => ({ ...p, featured: Boolean(p.featured), bullets: asStrings(p.bullets) }));
}

export function getIndustryProjects(): Project[] {
  return readProjects('industry-projects');
}

export function getPersonalProjects(): Project[] {
  return readProjects('personal-projects');
}

export function getTechStacks(): TechStacks {
  const { data } = readFile('tech-stacks');
  return {
    primary: asStrings(data.primary),
    categories: ((data.categories || []) as SkillCategory[]).map((c) => ({
      title: c.title,
      items: asStrings(c.items),
    })),
  };
}
