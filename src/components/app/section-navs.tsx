"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Building2, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { PAGE_EDGE } from "./page-header";
import { SectionNav, type SectionTab } from "./section-nav";

const WIDE = ["/app/grow/profile", "/app/grow/practice"];
const MEDIUM = ["/app/grow/progress", "/app/grow/tracks"]; // a single track is a narrow page

/**
 * My growth has no tabs: its home links to everything. Every page under it
 * gets one way back home (a longer case has its own).
 */
export function GrowBackLink({ label }: { label: string }) {
  const path = usePathname();
  if (path === "/app/grow" || path.startsWith("/app/grow/practice/")) return null;
  // Lines up with the column of the page under it.
  const width = WIDE.some((p) => path.startsWith(p)) ? "max-w-6xl" : MEDIUM.includes(path) ? "max-w-5xl" : "max-w-3xl";
  return (
    <div className={cn(PAGE_EDGE, "-mb-2 w-full px-4 pt-4 sm:px-8", width)}>
      <Link href="/app/grow" className="-ms-2 inline-flex items-center gap-1.5 rounded-control px-2 py-1 text-sm font-medium text-secondary hover:bg-surface-subtle hover:text-text">
        <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
        {label}
      </Link>
    </div>
  );
}

// Icons can't cross the server/client boundary as props, so each section has a small wrapper.
export function SectionNavOrg(props: { title: string; tabs: SectionTab[] }) {
  return <SectionNav {...props} icon={Building2} />;
}
export function SectionNavAdmin(props: { title: string; tabs: SectionTab[] }) {
  return <SectionNav {...props} icon={Shield} />;
}
