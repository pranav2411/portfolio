"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${portfolioData.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-surface py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 border-t border-foreground pt-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              05 — Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s build something durable.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Available for full-time engineering roles, technical advisory, and
              high-leverage product builds. Reach out directly by email or
              connect below.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${portfolioData.email}`}
                className="inline-flex items-center gap-2 bg-foreground px-5 py-3 font-mono text-xs font-medium text-surface transition-colors hover:bg-accent"
              >
                <Mail className="h-4 w-4" />
                {portfolioData.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-border bg-background px-4 py-3 font-mono text-xs text-foreground transition-colors hover:border-foreground"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 md:col-span-5 md:items-end">
            <div className="w-full max-w-xs border border-border bg-background p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Elsewhere
              </p>
              <ul className="mt-4 divide-y divide-border">
                {portfolioData.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        social.href.startsWith("http") ? "noreferrer" : undefined
                      }
                      className="flex items-center justify-between py-2.5 text-sm text-foreground transition-colors hover:text-accent"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <span>
            © 2026 {portfolioData.name}. All rights reserved.
          </span>
          <span>
            {portfolioData.location} · {portfolioData.timezone}
          </span>
        </div>
      </div>
    </footer>
  );
}
