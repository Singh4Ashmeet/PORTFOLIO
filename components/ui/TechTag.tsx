import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function TechTag({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-button border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[11px] tracking-[0.04em] text-secondary transition duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white",
        className,
      )}
      {...props}
    />
  );
}
