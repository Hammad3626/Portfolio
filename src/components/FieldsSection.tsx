import {
  Code2,
  Cpu,
  Film,
  Globe,
  Layers,
  Palette,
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
  palette: Palette,
  shield: Shield,
  layers: Layers,
  terminal: Terminal,
  globe: Globe,
  cpu: Cpu,
  sparkles: Sparkles,
};

const statusStyleMap: Record<FieldStatus, string> = {
  Current: "border-teal-400/35 bg-teal-500/15 text-teal-200",
  Experience: "border-sky-400/35 bg-sky-500/15 text-sky-200",
  "Worked With": "border-sky-400/35 bg-sky-500/15 text-sky-200",
  Learning: "border-violet-400/35 bg-violet-500/15 text-violet-200",
  "Open to Work": "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
};

function getDefaultToolsLabel(status?: FieldStatus): string {
  if (status === "Learning") {
    return "Exploring / Planned Areas";
  }
  return "Tools & Technologies Used";
}

export function FieldsSection() {
  const fields = getSortedFieldsOfWork();

  return (
    <section id="fields" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Fields of Work"
          title="What I Do & Practical Experience"
          description="Full-stack software engineering as my primary focus, alongside hands-on experience in video editing and graphic design."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {fields.map((field, idx) => {
            const Icon = field.icon ? iconMap[field.icon] : Layers;
            const statusStyle = field.status
              ? statusStyleMap[field.status]
              : "border-slate-400/30 bg-slate-500/15 text-slate-200";
            const isCurrent = field.status === "Current";
            const isLearning = field.status === "Learning";
            const toolList = field.tools ?? field.skills ?? [];
            const toolsHeading =
              field.toolsLabel ?? getDefaultToolsLabel(field.status);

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
                            ? "border-teal-400/35 bg-teal-500/15 text-teal-300"
                            : isLearning
                              ? "border-violet-400/25 bg-violet-500/10 text-violet-300"
                              : "border-sky-400/30 bg-sky-500/10 text-sky-300"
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

                  {toolList.length > 0 ? (
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {toolsHeading}
                      </p>
                      <ul
                        aria-label={`${field.title} — ${toolsHeading}`}
                        className="flex flex-wrap gap-2"
                      >
                        {toolList.map((tool) => (
                          <li
                            key={tool}
                            className="rounded-md border border-white/10 bg-slate-950/65 px-2.5 py-1 font-mono text-xs text-slate-200"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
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
