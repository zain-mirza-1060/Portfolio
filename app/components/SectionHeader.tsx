import Reveal from './Reveal';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  aside,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div className="flex max-w-2xl flex-col gap-2.5">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display text-[28px] font-semibold leading-tight text-fg md:text-[34px]">{title}</h2>
        {description && <p className="text-base leading-relaxed text-fg-muted">{description}</p>}
      </div>
      {aside}
    </Reveal>
  );
}
