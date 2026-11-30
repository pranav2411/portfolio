"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Code2 } from "lucide-react";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import {
  portfolioData,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack",
  "AI & Voice",
  "Enterprise & ERP",
  "Systems & Tooling",
];

function ProjectRow({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group relative border-b border-border bg-surface transition-colors hover:bg-neutral-50/80">
      <div className="absolute inset-y-0 left-0 w-0.5 bg-transparent transition-colors group-hover:bg-accent" />

      <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12 md:p-8">
        <div className="flex flex-col justify-between gap-4 md:col-span-3">
          <div className="flex items-baseline justify-between md:flex-col md:justify-start md:gap-1.5">
            <span className="font-mono text-xs font-medium text-accent">
              {project.index} / {project.year}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted">
              {project.category}
            </span>
          </div>

          <div className="hidden md:block">
            <ProjectDiagram projectId={project.id} />
          </div>
        </div>

        <div className="md:col-span-6">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-muted">
            {project.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 md:col-span-3 md:items-end md:text-right">
          <span className="inline-block border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground">
            {project.metrics}
          </span>

          <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-foreground"
              >
                <Code2 className="h-3.5 w-3.5" />
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 bg-foreground px-3 py-1.5 font-mono text-xs text-surface transition-colors hover:bg-accent"
              >
                Live
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-foreground"
          >
            <span>{expanded ? "Hide notes" : "Architecture notes"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-border bg-background px-6 py-5 md:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono text-xs uppercase tracking-wider text-muted">
                Engineering Notes
              </span>
            </div>
            <ul className="space-y-2 text-sm text-neutral-700 md:col-span-9">
              {project.architecture.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="border-b border-border py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-foreground pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              01 — Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? "border-foreground bg-foreground text-surface"
                      : "border-border bg-surface text-muted hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-x border-border">
          {filteredProjects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
