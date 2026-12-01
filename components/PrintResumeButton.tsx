"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 bg-foreground px-4 py-2 font-mono text-xs font-medium text-surface transition-colors hover:bg-accent"
    >
      <Printer className="h-3.5 w-3.5" />
      Save / Print PDF
    </button>
  );
}
