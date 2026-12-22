"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { PAGE_EDGE } from "./page-header";

export interface SectionTab {
  href: string;
  label: string;
  /** Match only the exact path (for a section's overview tab). */
  exact?: boolean;
}

/**
 * A section's own navigation (Organisation, Platform admin): underlined tabs
 * above the page, so the main menu stays short.
 */
export function SectionNav({ title, icon: Icon, tabs, hideOn = [] }: { title: string; icon?: LucideIcon; tabs: SectionTab[]; hideOn?: string[] }) {
  const pathname = usePathname();
  if (hideOn.some((p) => pathname.startsWith(p))) return null;
  const current = tabs
    .filter((t) => (t.exact ? pathname === t.href : pathname === t.href || pathname.startsWith(`${t.href}/`)))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
  return (
    <div className={cn(PAGE_EDGE, "w-full max-w-6xl px-4 pt-4 sm:px-8")}>
      <div className="flex items-center gap-5 overflow-x-auto border-b border-border [scrollbar-width:none]">
        <span className="flex h-11 shrink-0 items-center gap-2 text-sm font-semibold text-text">
          {Icon ? (
            <Icon className="size-4 text-tertiary" strokeWidth={2} aria-hidden />
          ) : null}
          {title}
        </span>
        <nav aria-label={title} className="flex shrink-0 items-center gap-1">
          {tabs.map((t) => {
            const active = t.href === current;
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-11 items-center whitespace-nowrap px-3 text-sm font-medium transition-colors duration-150 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
                  active ? "font-semibold text-text after:bg-accent" : "text-secondary hover:text-text",
                )}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
