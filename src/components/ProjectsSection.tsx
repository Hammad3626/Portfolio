import {
  ArrowUpRight,
  FolderGit2,
  Sparkles,
} from "lucide-react";
import { projects } from "@/data/projects";
import { GitHubIcon } from "./BrandIcons";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Projects"
          title="Selected Projects"
          description="Academic, client, and web development projects built across the MERN stack and modern web technologies."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => {
            const isFeatured = Boolean(project.featured);
            const hasLinks = Boolean(project.liveUrl || project.repoUrl);

            return (
              <Reveal
                key={project.id}
                delay={idx * 0.05}
                className={isFeatured ? "md:col-span-2" : "h-full"}
              >
                <article
                  className={`glass-surface-interactive relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 ${
                    isFeatured
                      ? "border-sky-400/35 bg-gradient-to-br from-slate-900/85 via-slate-900/70 to-sky-950/35"
                      : ""
                  }`}
                >
                  {isFeatured ? (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent"
                      aria-hidden="true"
                    />
                  ) : null}

                  <div>
                    {project.imageUrl ? (
                      <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-slate-950/70">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.imageUrl}
                          alt={project.imageAlt ?? `${project.title} preview`}
                          className="h-48 w-full object-cover object-top"
                          loading="lazy"
                        />
                      </div>
                    ) : null}

                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            isFeatured
                              ? "border-sky-400/40 bg-sky-500/15 text-sky-300"
                              : "border-white/10 bg-white/5 text-teal-300"
                          }`}
                        >
                          {isFeatured ? (
                            <Sparkles className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                          )}
                        </div>

                        <span className="font-mono text-xs text-slate-400">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {project.badge ? (
                        <span className="inline-flex items-center rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-xs font-medium text-sky-200">
                          {project.badge}
                        </span>
                      ) : null}
                    </div>

                    <h3
                      className={`font-semibold text-slate-50 ${
                        isFeatured ? "text-2xl sm:text-3xl" : "text-xl"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`mt-3 leading-relaxed text-slate-300 ${
                        isFeatured ? "max-w-3xl text-base" : "text-sm"
                      }`}
                    >
                      {project.description}
                    </p>
                  </div>

                  {((project.tags && project.tags.length > 0) || hasLinks) ? (
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                      {project.tags && project.tags.length > 0 ? (
                        <ul
                          aria-label={`${project.title} tags`}
                          className="flex flex-wrap gap-2"
                        >
                          {project.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-md border border-white/10 bg-slate-950/65 px-2.5 py-1 font-mono text-xs text-slate-200"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span />
                      )}

                      {hasLinks ? (
                        <div className="flex flex-wrap items-center gap-3">
                          {project.repoUrl ? (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                            >
                              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              Source
                            </a>
                          ) : null}
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-100 transition-colors hover:bg-sky-500/25"
                            >
                              Live Demo
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>
                      ) : null}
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
