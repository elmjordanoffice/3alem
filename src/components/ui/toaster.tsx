"use client";
import { Toaster as Sonner } from "sonner";
import { useTheme } from "next-themes";

export function Toaster({ dir }: { dir: "ltr" | "rtl" }) {
  const { resolvedTheme } = useTheme();
  return (
    <Sonner
      theme={(resolvedTheme as "light" | "dark") ?? "light"}
      dir={dir}
      position={dir === "rtl" ? "bottom-left" : "bottom-right"}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-card !border-0 !bg-[var(--glass-tint-strong)] !text-text !shadow-[inset_0_1px_0_var(--glass-e1),inset_0_0_0_1px_var(--glass-e4),var(--glass-drop)] !backdrop-blur-[22px] !backdrop-saturate-[1.7] !font-sans !text-sm",
          description: "!text-secondary",
          actionButton: "!bg-accent !text-accent-foreground",
        },
      }}
    />
  );
}
