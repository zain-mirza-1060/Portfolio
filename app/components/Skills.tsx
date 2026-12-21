import type { TechStacks } from '@/lib/types';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Skills({ techStacks }: { techStacks: TechStacks }) {
  const { primary, categories } = techStacks;

  return (
    <section id="skills" className="scroll-mt-20 border-t border-ink-divider">
      <div className="container-page py-16 md:py-24">
        <SectionHeader eyebrow="Skills" title="Technical toolkit" />

        {primary.length > 0 && (
          <Reveal className="mb-10 flex flex-wrap items-center gap-3">
            <span className="label-caps mr-2">Primary stack</span>
            {primary.map((skill) => (
              <span
                key={skill}
                className="rounded-[10px] border border-accent/40 bg-accent/[0.08] px-4 py-2 text-[14.5px] font-semibold text-fg"
              >
                {skill}
              </span>
            ))}
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {categories.map((category, i) => (
            <Reveal key={category.title} delay={i * 0.06} className="card px-6 py-[22px]">
              <h3 className="mb-4 text-[17px] font-semibold text-accent">{category.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li key={item} className="chip">{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
