"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

type TabId = "profile" | "currently" | "principles";

const tabs: Array<{ id: TabId; label: string }> = [
  { id: "profile", label: "01. Profile" },
  { id: "currently", label: "02. Now" },
  { id: "principles", label: "03. Ethos" },
];

export function HeroTelemetryCard() {
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [localTime, setLocalTime] = useState<string>("--:-- IST");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setLocalTime(`${formatted} IST`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border border-foreground bg-surface shadow-[6px_6px_0px_0px_rgba(10,10,10,0.08)]">
      <div className="flex items-center justify-between border-b border-border bg-background px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-foreground">
            sys.telemetry
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-muted">
          {localTime}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Engineer details"
        className="grid grid-cols-3 border-b border-border bg-background"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`border-r border-border px-3 py-2 font-mono text-[11px] transition-colors last:border-r-0 ${
                isActive
                  ? "bg-foreground font-medium text-surface"
                  : "text-muted hover:bg-neutral-100 hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="h-48 overflow-y-auto p-4">
        {activeTab === "profile" && (
          <dl className="divide-y divide-border">
            {portfolioData.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center justify-between py-3 first:pt-1 last:pb-1"
              >
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  {metric.label}
                </dt>
                <dd className="font-mono text-xs font-medium text-foreground">
                  {metric.value}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between py-3 last:pb-1">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                Base
              </dt>
              <dd className="font-mono text-xs font-medium text-foreground">
                {portfolioData.location}
              </dd>
            </div>
          </dl>
        )}

        {activeTab === "currently" && (
          <div className="space-y-3 text-xs leading-relaxed">
            <div className="border-l-2 border-accent pl-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Building @ AKFD Studio
              </p>
              <p className="mt-0.5 font-medium text-foreground">
                Custom ERP connected with live Tally &amp; operational sync
              </p>
            </div>
            <div className="border-l-2 border-border pl-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Next Up &amp; Stack
              </p>
              <p className="mt-0.5 font-medium text-foreground">
                Open to full-time SDE roles · Shipping with Next.js, FastAPI, Gemini AI &amp; Java
              </p>
            </div>
          </div>
        )}

        {activeTab === "principles" && (
          <ul className="space-y-2.5 text-xs text-neutral-700">
            <li className="flex items-start gap-2">
              <span className="font-mono text-accent">01</span>
              <span>Simplicity and low latency are features.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-accent">02</span>
              <span>Measure p99 before optimizing abstractions.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-accent">03</span>
              <span>Interfaces should respect keyboard &amp; craft.</span>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}
