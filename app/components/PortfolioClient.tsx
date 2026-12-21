'use client';

import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';

import type { Intro, ContactInfo, ExperienceData, Project, TechStacks } from '@/lib/types';

type Props = {
  intro: Intro;
  contact: ContactInfo;
  experience: ExperienceData;
  industryProjects: Project[];
  personalProjects: Project[];
  techStacks: TechStacks;
};

export default function PortfolioClient({ intro, contact, experience, industryProjects, personalProjects, techStacks }: Props) {
  return (
    <main className="min-h-screen">
      <Navbar intro={intro} />
      <Hero intro={intro} />
      <About intro={intro} />
      <Experience jobs={experience.jobs} progression={experience.progression} />
      <Skills techStacks={techStacks} />
      <Projects industryProjects={industryProjects} personalProjects={personalProjects} />
      <Contact contact={contact} />
      <Footer intro={intro} />
    </main>
  );
}
