import type { Intro, SystemDiagram as Diagram } from '@/lib/types';

export default function Hero({ intro }: { intro: Intro }) {
  return (
    <section id="home" className="container-page scroll-mt-0">
      <div className="flex flex-wrap items-center gap-14 pb-20 pt-32 md:pb-24 md:pt-44">
        <div className="flex min-w-0 flex-[999_1_560px] animate-rise flex-col items-start">
          <p className="mb-[18px] text-[13px] font-semibold uppercase leading-[18px] tracking-[0.15em] text-accent md:text-sm">
            {intro.name} &nbsp;·&nbsp; {intro.title}
          </p>
          <h1 className="mb-[22px] text-balance font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.015em] text-fg sm:text-5xl lg:text-[58px]">
            {intro.headline}
            {intro.headlineAccent && (
              <>
                <br />
                <span className="text-accent">{intro.headlineAccent}</span>
              </>
            )}
          </h1>
          <p className="mb-[22px] max-w-[560px] text-[17px] leading-[1.55] text-fg-muted md:text-[19px]">{intro.tagline}</p>
          {intro.status && (
            <p className="mb-8 flex items-center gap-2.5 text-[15px] text-fg-dim">
              <span aria-hidden="true" className="h-2 w-2 flex-none rounded-full bg-accent" />
              {intro.status}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="btn-primary">View selected work</a>
            <a href="#contact" className="btn-secondary">Get in touch</a>
          </div>
        </div>

        {intro.diagram && <SystemDiagram diagram={intro.diagram} />}
      </div>
    </section>
  );
}

const NODE = 'absolute flex h-10 w-[104px] items-center justify-center rounded-[10px] text-[13.5px]';
const OUTER_NODE = `${NODE} border border-ink-line bg-ink-card font-medium text-fg-soft`;

/** Decorative architecture sketch: two inputs feed the core, which fans out to up to three outputs. */
function SystemDiagram({ diagram }: { diagram: Diagram }) {
  const [inTop, inMid] = diagram.inputs;
  const outTops = [40, 170, 300];
  const outPaths = ['M272 190 C304 190 304 60 336 60', 'M272 190 L336 190', 'M272 190 C304 190 304 320 336 320'];

  return (
    <div className="flex min-w-0 flex-[1_1_420px] flex-col items-center gap-[18px]" aria-hidden="true">
      {/* Scaled down on small screens; the outer box reserves the scaled footprint */}
      <div className="h-[228px] w-[264px] sm:h-[380px] sm:w-[440px]">
        <div className="relative h-[380px] w-[440px] origin-top-left scale-[0.6] sm:scale-100">
          <svg viewBox="0 0 440 380" className="absolute inset-0 h-[380px] w-[440px]">
            <g fill="none" className="stroke-ink-dash" strokeWidth="1.5" strokeDasharray="5 5">
              {inTop && <path className="animate-dash" d="M52 80 L52 170" />}
              <path className="animate-dash" d="M104 190 L168 190" />
              {diagram.outputs.slice(0, 3).map((_, i) => (
                <path key={i} className="animate-dash" d={outPaths[i]} />
              ))}
            </g>
          </svg>
          {inTop && <div className={`${OUTER_NODE} left-0 top-10`}>{inTop}</div>}
          {inMid && <div className={`${OUTER_NODE} left-0 top-[170px]`}>{inMid}</div>}
          <div className={`${NODE} left-[168px] top-[170px] animate-pulse-ring bg-accent font-semibold text-ink`}>{diagram.core}</div>
          {diagram.outputs.slice(0, 3).map((label, i) => (
            <div key={label} className={`${OUTER_NODE} right-0`} style={{ top: outTops[i] }}>
              {label}
            </div>
          ))}
        </div>
      </div>
      {diagram.caption && (
        <p className="text-[13px] font-medium uppercase tracking-[0.1em] text-fg-faint">{diagram.caption}</p>
      )}
    </div>
  );
}
