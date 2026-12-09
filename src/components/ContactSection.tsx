"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts; anchor links remain available.
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Get in Touch"
          description="Available for software engineering roles, full-stack web development projects, and collaborative team opportunities."
        />

        <Reveal>
          <div className="glass-surface relative overflow-hidden rounded-3xl p-6 sm:p-10">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sky-500/12 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  {profile.location}
                </div>

                <h3 className="mt-4 text-2xl font-bold text-slate-50 sm:text-3xl">
                  Let’s connect directly.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Reach out via email or phone for direct inquiries, or connect with
                  me on GitHub and LinkedIn to review my work and background.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={profile.emailHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:brightness-110"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send Email
                  </a>
                  <a
                    href={profile.phoneHref}
                    className="glass-surface-interactive inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-100"
                  >
                    <Phone className="h-4 w-4 text-teal-300" aria-hidden="true" />
                    Call Now
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {/* Email Card */}
                <div className="glass-surface-interactive flex flex-col justify-between rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(profile.email, "email")}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-sky-400/40 hover:text-slate-100"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <a
                      href={profile.emailHref}
                      className="mt-1 block break-all text-sm font-medium text-slate-100 transition-colors hover:text-sky-300"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="glass-surface-interactive flex flex-col justify-between rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-500/10 text-teal-300">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(profile.phone, "phone")}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-teal-400/40 hover:text-slate-100"
                    >
                      {copiedField === "phone" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    <a
                      href={profile.phoneHref}
                      className="mt-1 block text-sm font-medium text-slate-100 transition-colors hover:text-teal-300"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                {/* GitHub Card */}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface-interactive group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                      <GitHubIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      GitHub
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-100 group-hover:text-sky-300">
                      github.com/Hammad3626
                    </p>
                  </div>
                </a>

                {/* LinkedIn Card */}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface-interactive group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                      <LinkedInIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-slate-100 group-hover:text-sky-300">
                      in/hammad-ali-9850a7254
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
