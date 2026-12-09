import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Internship Experience"
          description="Practical software development experience collaborating with engineering teams on full-stack web applications."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08} className="h-full">
              <article className="glass-surface-interactive flex h-full flex-col rounded-2xl p-6 sm:p-7">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-50">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-sky-300">
                        {exp.company}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-medium text-emerald-200">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {exp.status}
                  </span>
                </div>

                <ul className="mt-auto space-y-2.5 border-t border-white/10 pt-5 text-sm leading-relaxed text-slate-300">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
