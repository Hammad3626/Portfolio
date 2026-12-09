import { Code2, GitBranch, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

const pillars = [
  {
    icon: Layers,
    title: "Full-Stack MERN Development",
    description:
      "Building cohesive applications across MongoDB, Express.js, React.js, and Node.js.",
  },
  {
    icon: Code2,
    title: "REST APIs & Responsive UI",
    description:
      "Designing structured backend endpoints and integrating them with responsive interfaces.",
  },
  {
    icon: GitBranch,
    title: "Maintainable Workflows",
    description:
      "Writing scalable code and collaborating effectively using Git and GitHub.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Engineering Reliable Web Applications"
          description="Hands-on MERN stack experience backed by software engineering education, internships, and real client and team projects."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="glass-readable h-full rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-7 text-slate-200">
                {profile.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="glass-surface-interactive flex items-start gap-4 rounded-2xl p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
