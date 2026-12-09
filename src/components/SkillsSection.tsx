import {
  Braces,
  Database,
  Layout,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

const categoryIcons: Record<string, LucideIcon> = {
  languages: Braces,
  frontend: Layout,
  "backend-databases": Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Technical Skills"
          title="Languages, Frameworks & Tools"
          description="Core technologies and tools used across full-stack web projects, coursework, and internships."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Braces;
            return (
              <Reveal key={category.id} delay={idx * 0.06} className="h-full">
                <div className="glass-surface-interactive flex h-full flex-col rounded-2xl p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-500/10 text-teal-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-100">
                      {category.title}
                    </h3>
                  </div>

                  <ul
                    aria-label={category.title}
                    className="flex flex-wrap gap-2.5"
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/35 hover:text-sky-100"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
