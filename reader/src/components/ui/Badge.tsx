import type { ComponentProps } from "react";
import { cn } from "@/utils/cn.ts";

type BadgeVariant = "neutral" | "success" | "warning" | "danger";

type BadgeProps = ComponentProps<"span"> & {
  variant?: BadgeVariant;
};

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "border-navy-200 text-navy-500",
  success: "border-moss-600/35 text-moss-600",
  warning: "border-amber-500/50 text-amber-700",
  danger: "border-crimson-500/35 text-crimson-500",
};

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-1.5 py-px font-serif text-[11px] font-semibold uppercase tracking-[0.14em]",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="size-1 rotate-45 bg-current" />
      {children}
    </span>
  );
}
