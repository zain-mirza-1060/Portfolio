import type { Intro } from '@/lib/types';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/** Splits "Label: description" into its two parts. */
function splitHighlight(text: string) {
  const i = text.indexOf(': ');
  const body = i === -1 ? text : text.slice(i + 2);
  return { label: i === -1 ? '' : text.slice(0, i), body: body.charAt(0).toUpperCase() + body.slice(1) };
}

export default function About({ intro }: { intro: Intro }) {
  return (
    <section id="about" className="scroll-mt-20 border-t border-ink-divider">
      <div className="container-page py-16 md:py-24">
        <SectionHeader eyebrow="About" title="Background & expertise" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-7">
            <p className="text-lg leading-[1.7] text-fg-body">{intro.summary}</p>
            {intro.approach && <p className="text-base leading-[1.7] text-fg-muted">{intro.approach}</p>}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="card grid grid-cols-3 divide-x divide-ink-line lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
              {intro.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1 p-5 lg:flex-row lg:items-baseline lg:gap-4 lg:px-6">
                  <p className="font-display text-[28px] font-semibold leading-none text-accent lg:w-20 lg:flex-none">{stat.value}</p>
                  <p className="text-[13.5px] leading-snug text-fg-dim">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {intro.highlights.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {intro.highlights.map((text, i) => {
              const { label, body } = splitHighlight(text);
              return (
                <Reveal key={text} delay={i * 0.06} className="card flex flex-col gap-2 px-6 py-[22px]">
                  {label && <p className="text-[17px] font-semibold text-accent">{label}</p>}
                  <p className="text-[14.5px] leading-[1.55] text-fg-muted">{body}</p>
                </Reveal>
              );
            })}
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {intro.focus.length > 0 && (
            <Reveal className="card px-6 py-[22px]">
              <p className="label-caps mb-4">Current focus</p>
              <ul className="space-y-2.5">
                {intro.focus.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-fg-body">
                    <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {intro.domains.length > 0 && (
            <Reveal delay={0.06} className="card px-6 py-[22px]">
              <p className="label-caps mb-4">Industries</p>
              <ul className="flex flex-wrap gap-2">
                {intro.domains.map((domain) => (
                  <li key={domain} className="chip">{domain}</li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
