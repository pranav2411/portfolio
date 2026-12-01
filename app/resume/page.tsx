import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Resume — ${portfolioData.name}`,
  description: `ATS-friendly resume for ${portfolioData.name}, ${portfolioData.role}.`,
};

const featuredResumeProjectIds = [
  "akfd-erp",
  "aicall",
  "printflow",
  "geopothole",
  "tunnelsnap",
  "ar-gesture",
];

export default function ResumePage() {
  const resumeProjects = portfolioData.projects.filter((p) =>
    featuredResumeProjectIds.includes(p.id)
  );

  return (
    <div className="min-h-screen bg-background py-8 text-foreground print:bg-white print:py-0">
      {/* Top toolbar (hidden when printing) */}
      <div className="mx-auto mb-6 flex max-w-4xl items-center justify-between px-6 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
        <PrintResumeButton />
      </div>

      {/* Printable A4 Resume Sheet */}
      <article className="mx-auto max-w-4xl border border-border bg-surface p-8 shadow-sm sm:p-10 print:max-w-none print:border-0 print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b-2 border-foreground pb-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                {portfolioData.name}
              </h1>
              <p className="mt-0.5 text-sm font-medium text-muted">
                {portfolioData.role} · Full-Stack, Backend &amp; AI Systems
              </p>
            </div>
            <div className="space-y-0.5 text-left font-mono text-xs text-neutral-700 sm:text-right">
              <p>
                {portfolioData.location} · {portfolioData.phone}
              </p>
              <p>{portfolioData.email}</p>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-neutral-700">
            <span>github.com/pranav2411</span>
            <span>·</span>
            <span>linkedin.com/in/pranavkh2411</span>
            <span>·</span>
            <span>github.com/pranavkhandelwal24</span>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-4">
          <h2 className="border-b border-border pb-1 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            Summary
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-neutral-800">
            {portfolioData.summary}
          </p>
        </section>

        {/* Experience */}
        <section className="mt-4">
          <h2 className="border-b border-border pb-1 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            Experience
          </h2>
          <div className="mt-2.5 space-y-3">
            {portfolioData.experience.map((exp) => (
              <div key={`${exp.company}-${exp.period}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {exp.role}{" "}
                    <span className="font-normal text-neutral-700">
                      — {exp.company}
                    </span>
                  </h3>
                  <span className="font-mono text-[11px] text-muted">
                    {exp.period} · {exp.location}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-neutral-800">
                  <li>{exp.summary}</li>
                  {exp.highlights.slice(0, 2).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Key Projects */}
        <section className="mt-4">
          <h2 className="border-b border-border pb-1 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            Selected Projects
          </h2>
          <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {resumeProjects.map((project) => (
              <div
                key={project.id}
                className="border border-border/80 bg-background/50 p-2.5 print:bg-white"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xs font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[10px] text-muted">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-neutral-700">
                  {project.tagline}
                </p>
                <p className="mt-1.5 font-mono text-[10px] text-neutral-600">
                  {project.stack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-4">
          <h2 className="border-b border-border pb-1 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-xs text-neutral-800">
            {portfolioData.skills.map((group) => (
              <p key={group.category}>
                <span className="font-semibold text-foreground">
                  {group.category}:
                </span>{" "}
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Education & Achievements */}
        <section className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <h2 className="border-b border-border pb-1 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Education
            </h2>
            <div className="mt-2 space-y-2">
              {portfolioData.education.map((edu) => (
                <div key={edu.degree} className="text-xs">
                  <p className="font-semibold text-foreground">{edu.degree}</p>
                  <p className="text-neutral-700">{edu.institution}</p>
                  <p className="font-mono text-[11px] text-muted">
                    {edu.period} · {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="border-b border-border pb-1 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Certifications &amp; Awards
            </h2>
            <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[11px] leading-relaxed text-neutral-800">
              {portfolioData.certifications.slice(0, 2).map((c) => (
                <li key={c}>{c}</li>
              ))}
              {portfolioData.awards.slice(0, 2).map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </div>
  );
}
