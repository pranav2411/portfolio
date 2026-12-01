"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Check, Command, Copy, Search, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noreferrer");
    } else if (href.startsWith("/")) {
      router.push(href);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(portfolioData.email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setOpen(false);
    }, 900);
  };

  const actions = [
    { label: "Go to Selected Work", hint: "#work", onSelect: () => navigate("#work") },
    { label: "Go to Experience", hint: "#experience", onSelect: () => navigate("#experience") },
    { label: "Go to Technical Stack", hint: "#stack", onSelect: () => navigate("#stack") },
    { label: "Go to Contact", hint: "#contact", onSelect: () => navigate("#contact") },
    { label: "Open Printable Resume", hint: "/resume", onSelect: () => navigate("/resume") },
    {
      label: copied ? "Copied email to clipboard" : `Copy email (${portfolioData.email})`,
      hint: "Action",
      onSelect: copyEmail,
      isCopy: true,
    },
    ...portfolioData.socials
      .filter((s) => s.href.startsWith("http"))
      .map((s) => ({
        label: `Open ${s.label}`,
        hint: "External",
        onSelect: () => navigate(s.href),
        isExternal: true,
      })),
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
        className="inline-flex items-center gap-1.5 border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-foreground hover:text-foreground"
      >
        <Command className="h-3 w-3" />
        <span>K</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-24 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg border border-foreground bg-surface shadow-[8px_8px_0px_0px_rgba(10,10,10,0.15)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-muted" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-muted hover:text-foreground"
                aria-label="Close command menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="max-h-72 divide-y divide-border overflow-y-auto">
              {filtered.length === 0 ? (
                <li className="px-4 py-6 text-center font-mono text-xs text-muted">
                  No matching commands.
                </li>
              ) : (
                filtered.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={item.onSelect}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors hover:bg-neutral-100"
                    >
                      <span className="flex items-center gap-2 font-medium text-foreground">
                        {"isCopy" in item && item.isCopy ? (
                          copied ? (
                            <Check className="h-3.5 w-3.5 text-accent" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-muted" />
                          )
                        ) : null}
                        {item.label}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-xs text-muted">
                        {item.hint}
                        {"isExternal" in item && item.isExternal && (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
