import {
  Code2,
  Cpu,
  Film,
  Globe,
  Layers,
  Shield,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import {
  getSortedFieldsOfWork,
  type FieldIconName,
  type FieldStatus,
} from "@/data/fields";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

const iconMap: Record<FieldIconName, LucideIcon> = {
  code: Code2,
  film: Film,
  shield: Shield,
  layers: Layers,
  terminal: Terminal,
  globe: Globe,
  cpu: Cpu,
  sparkles: Sparkles,
};

const statusStyleMap: Record<FieldStatus, string> = {
  Current:
    "border-teal-400/35 bg-teal-500/15 text-teal-200",
  Learning:
    "border-violet-400/35 bg-violet-500/15 text-violet-200",
  "Open to Work":
    "border-sky-400/35 bg-sky-500/15 text-sky-200",
};

export function FieldsSection() {
  const fields = getSortedFieldsOfWork();

  return (
    <section id="fields" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Fields of Work"
          title="What I Do & Areas I’m Exploring"
          description="My active engineering focus alongside creative and technical disciplines I plan to learn next."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {fields.map((field, idx) => {
            const Icon = field.icon ? iconMap[field.icon] : Layers;
            const statusStyle = field.status
              ? statusStyleMap[field.status]
              : "border-slate-400/30 bg-slate-500/15 text-slate-200";
            const isCurrent = field.status === "Current";

            return (
              <Reveal key={field.id} delay={idx * 0.06} className="h-full">
                <article
                  className={`glass-surface-interactive flex h-full flex-col justify-between rounded-2xl p-6 ${
                    isCurrent ? "border-sky-400/25" : ""
                  }`}
                >
                  <div>
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                          isCurrent
                            ? "border-sky-400/35 bg-sky-500/15 text-sky-300"
                            : "border-violet-400/25 bg-violet-500/10 text-violet-300"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      {field.status ? (
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-medium ${statusStyle}`}
                        >
                          {field.status}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="text-xl font-semibold leading-snug text-slate-50">
                      {field.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {field.description}
                    </p>
                  </div>

                  {field.skills && field.skills.length > 0 ? (
                    <ul
                      aria-label={`${field.title} technologies`}
                      className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4"
                    >
                      {field.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-white/10 bg-slate-950/65 px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
