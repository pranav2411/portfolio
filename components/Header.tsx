import Link from "next/link";
import { CommandMenu } from "@/components/CommandMenu";
import { portfolioData } from "@/data/portfolio";

const navItems = [
  { index: "01", label: "Work", href: "#work" },
  { index: "02", label: "Experience", href: "#experience" },
  { index: "03", label: "Stack", href: "#stack" },
  { index: "04", label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link
          href="#"
          className="group flex items-center gap-3 text-sm font-medium tracking-tight"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-foreground bg-foreground font-mono text-xs font-semibold text-surface transition-colors group-hover:border-accent group-hover:bg-accent">
            {portfolioData.monogram}
          </span>
          <span className="font-semibold tracking-tight text-foreground">
            {portfolioData.name}
          </span>
          <span className="hidden font-mono text-xs text-muted lg:inline">
            / {portfolioData.role}
          </span>
        </Link>

        <div className="flex items-center gap-6 sm:gap-8">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-1.5 text-muted transition-colors hover:text-foreground"
              >
                <span className="font-mono text-[10px] text-muted/70 transition-colors group-hover:text-accent">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:border-l md:border-border md:pl-5">
            <CommandMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
