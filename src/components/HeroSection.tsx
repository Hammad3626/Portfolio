import { ArrowRight, Mail, MapPin, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { HeroEntrance } from "./MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Identity, introduction, and primary CTAs */}
          <div className="lg:col-span-7">
            <HeroEntrance delay={0}>
              <div className="glass-badge mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200">
                <span className="inline-flex items-center gap-1.5 text-teal-300">
                  <span
                    className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.8)]"
                    aria-hidden="true"
                  />
                  {profile.role}
                </span>
                <span className="text-slate-500" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.07}>
              <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
                <span className="block">{profile.name}</span>
                <span className="text-gradient-accent mt-2 block text-2xl font-semibold sm:text-3xl lg:text-4xl">
                  {profile.headline}
                </span>
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.14}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {profile.heroIntro}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.21}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:brightness-110"
                >
                  View Projects
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contact"
                  className="glass-surface-interactive inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-slate-100"
                >
                  Contact Me
                </a>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.28}>
              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-badge inline-flex items-center gap-2 rounded-lg px-3.5 py-2 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                >
                  <GitHubIcon className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-badge inline-flex items-center gap-2 rounded-lg px-3.5 py-2 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                >
                  <LinkedInIcon className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={profile.emailHref}
                  className="glass-badge inline-flex items-center gap-2 rounded-lg px-3.5 py-2 transition-colors hover:border-teal-400/40 hover:text-teal-200"
                >
                  <Mail className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  {profile.email}
                </a>
              </div>
            </HeroEntrance>
          </div>

          {/* Right column: Software engineering code-motif glass card */}
          <div className="lg:col-span-5">
            <HeroEntrance delay={0.18}>
              <div className="glass-surface relative overflow-hidden rounded-2xl p-5 sm:p-6">
                <div
                  className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-sky-500/15 blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-violet-500/15 blur-2xl"
                  aria-hidden="true"
                />

                {/* Window header bar */}
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>developer.profile.ts</span>
                  </div>
                </div>

                {/* Structured code-style summary */}
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-slate-200 sm:text-[13px]">
                  <code>
                    <span className="text-violet-300">const</span>{" "}
                    <span className="text-sky-300">engineer</span>{" "}
                    <span className="text-slate-400">=</span> {"{\n"}
                    {"  "}name:{" "}
                    <span className="text-teal-300">&quot;{profile.name}&quot;</span>,
                    {"\n"}
                    {"  "}location:{" "}
                    <span className="text-teal-300">&quot;{profile.location}&quot;</span>,
                    {"\n"}
                    {"  "}coreStack: [
                    <span className="text-amber-200">&quot;MongoDB&quot;</span>,{" "}
                    <span className="text-amber-200">&quot;Express&quot;</span>,{" "}
                    <span className="text-amber-200">&quot;React&quot;</span>,{" "}
                    <span className="text-amber-200">&quot;Node.js&quot;</span>],
                    {"\n"}
                    {"  "}practices: [
                    <span className="text-sky-200">&quot;REST APIs&quot;</span>,{" "}
                    <span className="text-sky-200">&quot;Responsive UI&quot;</span>,{" "}
                    <span className="text-sky-200">&quot;Git&quot;</span>],
                    {"\n"}
                    {"  "}degree:{" "}
                    <span className="text-teal-300">
                      &quot;BS Software Engineering&quot;
                    </span>
                    {"\n"}
                    {"};"}
                  </code>
                </pre>

                {/* Factual profile highlights */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {profile.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-slate-950/55 px-3 py-2.5"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-100">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
