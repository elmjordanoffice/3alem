import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Every page starts where the widest page (72rem, centred) starts, so titles don't jump
 * sideways from one page to the next; narrower pages just end sooner.
 */
export const PAGE_EDGE = "ms-[max(0px,calc((100%-72rem)/2))] me-auto";

export function PageContainer({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn(PAGE_EDGE, "w-full max-w-5xl px-4 pb-16 pt-6 sm:px-8 lg:pt-6", className)} {...props} />;
}

/**
 * Every page opens the same way: an optional eyebrow, a bold title with
 * tight tracking and one line of context. Actions sit at the end of the row.
 */
export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  eyebrow?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-8", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex min-w-0 flex-col gap-2">
          {eyebrow ? <p className="eyebrow text-tertiary">{eyebrow}</p> : null}
          <h1 className="text-[2rem] leading-[1.1] text-text sm:text-[2.5rem]">{title}</h1>
          {description ? <p className="reading text-[15px] leading-relaxed text-secondary">{description}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:flex-nowrap">{actions}</div> : null}
      </div>
    </div>
  );
}
