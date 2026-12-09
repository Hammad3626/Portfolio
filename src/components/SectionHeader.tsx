import { Reveal } from "./MotionPrimitives";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-sky-400">
          {index}
        </span>
        <span className="h-px w-8 bg-gradient-to-r from-sky-400/70 to-teal-400/20" />
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
