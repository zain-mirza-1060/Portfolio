import type { Job } from '@/lib/types';
import { projectAnchor } from '@/lib/slug';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Experience({ jobs, progression }: { jobs: Job[]; progression: string }) {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-ink-divider">
      <div className="container-page py-16 md:py-24">
        <SectionHeader eyebrow="Experience" title="Where I've worked" />

        <ol className="relative space-y-5">
          {jobs.map((job, index) => (
            <Reveal key={`${job.company}-${job.role}`} delay={Math.min(index, 3) * 0.05}>
              <li className="card grid grid-cols-1 gap-x-10 gap-y-4 px-6 py-6 md:grid-cols-[220px_1fr] md:px-8 md:py-7">
                <div className="flex flex-col gap-1.5">
                  <p className="label-caps">{job.period}</p>
                  <p className="text-[15px] font-medium text-fg-soft">{job.company}</p>
                  {job.location && <p className="text-sm text-fg-faint">{job.location}</p>}
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold text-fg md:text-[22px]">{job.role}</h3>

                  {job.bullets.length > 0 && (
                    <ul className="mt-3 space-y-2.5">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-[15px] leading-relaxed text-fg-muted">
                          <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-accent/70" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {job.projects.length > 0 && (
                    <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg-faint">
                      <span>Products:</span>
                      {job.projects.map((name, i) => (
                        <span key={name} className="flex items-center gap-2">
                          <a href={`#${projectAnchor(name)}`} className="font-medium text-accent hover:underline hover:underline-offset-4">
                            {name}
                          </a>
                          {i < job.projects.length - 1 && <span aria-hidden="true">·</span>}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        {progression && (
          <Reveal className="mt-8 rounded-[14px] border border-accent/25 bg-accent/[0.06] px-6 py-6 md:px-8">
            <p className="label-caps mb-2 text-accent">Career progression</p>
            <p className="text-[15px] leading-[1.7] text-fg-body">{progression}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
