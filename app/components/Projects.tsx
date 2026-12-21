import type { Project } from '@/lib/types';
import { projectAnchor } from '@/lib/slug';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Orders projects so two featured (double-width) cards alternate sides in a 3-column grid:
 * [F F][a]  /  [b][F F]  /  [c][d][e] ...
 */
function arrange(projects: Project[]) {
  const featured = projects.filter((p) => p.featured).slice(0, 2);
  const rest = projects.filter((p) => !featured.includes(p));
  if (featured.length < 2 || rest.length < 2) return projects.map((p) => ({ ...p, featured: false }));
  return [featured[0], rest[0], rest[1], featured[1], ...rest.slice(2)];
}

const techList = (tech: string) => tech.split(',').map((t) => t.trim()).filter(Boolean);

export default function Projects({
  industryProjects,
  personalProjects,
}: {
  industryProjects: Project[];
  personalProjects: Project[];
}) {
  const work = arrange(industryProjects);

  return (
    <section id="projects" className="scroll-mt-20 border-t border-ink-divider">
      <div className="container-page py-16 md:py-24">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects"
          aside={
            personalProjects.length > 0 ? (
              <a href="#side-projects" className="text-[15px] text-fg-dim transition-colors hover:text-fg">
                Side projects <span className="text-accent">→</span>
              </a>
            ) : undefined
          }
        />

        <div className="grid grid-flow-row-dense grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {work.map((project, i) => (
            <Reveal
              key={project.name}
              delay={(i % 3) * 0.06}
              className={
                project.featured
                  ? 'md:col-span-2'
                  : // an odd card out at the end of the 2-column layout spans the row
                    work.length % 2 === 1 && i === work.length - 1
                    ? 'md:col-span-2 lg:col-span-1'
                    : undefined
              }
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {personalProjects.length > 0 && (
          <div id="side-projects" className="scroll-mt-24 pt-14">
            <Reveal className="mb-6 flex flex-col gap-2">
              <p className="eyebrow">Side projects</p>
              <p className="text-[15px] text-fg-dim">Independent builds for clients and causes.</p>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {personalProjects.map((project, i) => (
                <Reveal key={project.name} delay={i * 0.06}>
                  <ProjectCard project={{ ...project, featured: false }} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <Reveal className="mt-14 flex flex-wrap items-center gap-4">
          <p className="text-[15px] text-fg-dim">Have something similar in mind?</p>
          <a href="#contact" className="text-[15px] font-medium text-fg-soft hover:text-fg">
            Let&apos;s talk <span className="text-accent">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const tech = techList(project.tech);
  const preview = project.featured ? project.bullets.slice(0, 2) : [];
  const more = project.bullets.slice(preview.length);
  const hasDetails = more.length > 0 || Boolean(project.company);

  return (
    <article
      id={projectAnchor(project.name)}
      className={`card group flex h-full scroll-mt-28 flex-col gap-2 transition-colors duration-300 hover:border-accent/40 ${
        project.featured ? 'px-7 py-7 md:px-8' : 'px-6 py-[22px]'
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className={`font-semibold text-accent ${project.featured ? 'font-display text-[22px]' : 'text-[17px]'}`}>
          {project.name}
        </h3>
        {project.category && <p className="label-caps whitespace-nowrap">{project.category}</p>}
      </div>

      <p className={`leading-[1.5] text-fg-muted ${project.featured ? 'text-base' : 'text-[14.5px]'}`}>{project.tagline}</p>

      {preview.length > 0 && (
        <ul className="mt-2 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
          {preview.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-[14.5px] leading-relaxed text-fg-body">
              <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-accent/70" />
              {bullet}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-3 pt-1">
        <p className="text-[13px] leading-relaxed text-fg-faint">{tech.join(' · ')}</p>

        {hasDetails && (
          <details className="group/details">
            <summary className="cursor-pointer list-none text-[13.5px] font-medium text-fg-dim transition-colors hover:text-fg [&::-webkit-details-marker]:hidden">
              <span className="group-open/details:hidden">Details <span className="text-accent">+</span></span>
              <span className="hidden group-open/details:inline">Hide details <span className="text-accent">−</span></span>
            </summary>
            <ul className="mt-3 space-y-2 border-t border-ink-line pt-3">
              {project.company && (
                <li className="text-[13px] text-fg-dim">
                  Built at <span className="font-medium text-fg-soft">{project.company}</span>
                </li>
              )}
              {more.map((bullet) => (
                <li key={bullet} className="flex gap-2.5 text-[13.5px] leading-relaxed text-fg-muted">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 flex-none rounded-full bg-accent/70" />
                  {bullet}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </article>
  );
}
