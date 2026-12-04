import type { ReactNode } from "react";
import { cn } from "@/utils/cn.ts";

type AlertVariant = "info" | "success" | "error";

type AlertProps = {
  variant?: AlertVariant;
  title?: string;
  className?: string;
  children?: ReactNode;
};

const variantClasses: Record<AlertVariant, { rule: string; title: string }> = {
  info: { rule: "border-woad-600/70", title: "text-woad-600" },
  success: { rule: "border-moss-600/70", title: "text-moss-600" },
  error: { rule: "border-crimson-500/80", title: "text-crimson-500" },
};

export function Alert({
  variant = "info",
  title,
  className,
  children,
}: AlertProps) {
  const styles = variantClasses[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "border-l-2 bg-parchment-100/60 py-3 pr-4 pl-4 text-sm text-ink-700",
        styles.rule,
        className,
      )}
    >
      {title && (
        <p className={cn("font-serif text-base font-semibold", styles.title)}>
          {title}
        </p>
      )}
      {children && <div className={cn(title && "mt-0.5")}>{children}</div>}
    </div>
  );
}
