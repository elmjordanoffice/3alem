"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Building2, Shield } from "lucide-react";
import { SectionNav, type SectionTab } from "./section-nav";

/**
 * My growth has no tabs: its home links to everything. Every page under it
 * gets one way back home (a longer case has its own).
 */
export function GrowBackLink({ label }: { label: string }) {
  const path = usePathname();
  if (path === "/app/grow" || path.startsWith("/app/grow/practice/")) return null;
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-4 sm:px-8 lg:pt-0">
      <Link href="/app/grow" className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-medium text-secondary hover:bg-surface-subtle hover:text-text">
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
