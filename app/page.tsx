import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { Header } from "@/components/Header";
import { HeroTelemetryCard } from "@/components/HeroTelemetryCard";
import { ProjectsSection } from "@/components/ProjectsSection";
import { portfolioData } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-swiss-grid border-b border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-end gap-12 md:grid-cols-12">
              <div className="md:col-span-8">
                <div className="inline-flex items-center gap-2 border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span>{portfolioData.availability.label}</span>
                </div>

                <h1 className="mt-8 text-4xl font-semibold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
                  {portfolioData.headline}
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                  {portfolioData.summary}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 bg-foreground px-5 py-3 font-mono text-xs font-medium text-surface transition-colors hover:bg-accent"
                  >
                    View selected work
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 border border-border bg-surface px-5 py-3 font-mono text-xs font-medium text-foreground transition-colors hover:border-foreground"
                  >
                    Get in touch
                  </a>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-2 border border-border bg-background px-5 py-3 font-mono text-xs font-medium text-foreground transition-colors hover:border-foreground"
                  >
                    View Resume
                  </Link>
                </div>
              </div>

              <div className="md:col-span-4">
                <HeroTelemetryCard />
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <ProjectsSection />

        {/* Experience */}
        <section id="experience" className="border-b border-border bg-surface py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="md:sticky md:top-24">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">
                    02 — Experience
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                    Career Timeline
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Shipping production software across cloud infrastructure,
                    developer platforms, and high-throughput web apps.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border border-t border-foreground md:col-span-8">
                {portfolioData.experience.map((item) => (
                  <div key={`${item.company}-${item.period}`} className="py-8">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h3 className="text-xl font-semibold tracking-tight">
                        {item.role}{" "}
                        <span className="font-normal text-muted">
                          @ {item.company}
                        </span>
                      </h3>
                      <span className="font-mono text-xs text-muted">
                        {item.period} · {item.location}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-muted">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-foreground" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Stack */}
        <section id="stack" className="border-b border-border py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="border-b border-foreground pb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                03 — Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Technical Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y divide-border border-x border-b border-border bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
              {portfolioData.skills.map((group) => (
                <div key={group.category} className="p-6 md:p-8">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                    {group.category}
                  </h3>
                  <ul className="mt-5 grid grid-cols-2 gap-y-3 text-sm font-medium">
                    {group.items.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 bg-accent" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Recognition */}
        <section className="border-b border-border bg-surface py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="border-b border-foreground pb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                04 — Credentials
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Education &amp; Recognition
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y divide-border border-x border-b border-border md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="p-6 md:p-8">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                  Education
                </h3>
                <div className="mt-5 space-y-5">
                  {portfolioData.education.map((edu) => (
                    <div key={edu.degree}>
                      <p className="text-sm font-semibold text-foreground">
                        {edu.degree}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {edu.institution}
                      </p>
                      <p className="mt-1 font-mono text-xs text-accent">
                        {edu.period} · {edu.score}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                  Certifications
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-neutral-700">
                  {portfolioData.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-foreground" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                  Awards &amp; Leadership
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-neutral-700">
                  {portfolioData.awards.map((award) => (
                    <li key={award} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{award}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ContactSection />
    </div>
  );
}
