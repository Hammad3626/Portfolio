import { Award, GraduationCap } from "lucide-react";
import { educationItems } from "@/data/education";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Education & Training"
          title="Academic Foundation & Practical Training"
          description="Formal software engineering degree complemented by hands-on full-stack JavaScript training."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {educationItems.map((item, idx) => {
            const isDegree = idx === 0;
            const Icon = isDegree ? GraduationCap : Award;

            return (
              <Reveal key={item.id} delay={idx * 0.08} className="h-full">
                <article className="glass-surface-interactive flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-slate-50">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-sky-300">
                            {item.institution}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-white/15 bg-slate-950/65 px-3 py-1 font-mono text-xs font-medium text-slate-200">
                        {item.periodOrStatus}
                      </span>
                    </div>

                    {item.description ? (
                      <p className="text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    ) : null}
                  </div>

                  {item.detailLabel ? (
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <span className="inline-flex items-center rounded-lg border border-teal-400/30 bg-teal-500/10 px-3 py-1.5 font-mono text-xs font-medium text-teal-200">
                        {item.detailLabel}
                      </span>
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
