import type { ComponentProps } from "react";
import { cn } from "@/utils/cn.ts";

type CardProps = ComponentProps<"div">;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-sm border border-parchment-200 bg-white/70 p-6 shadow-[0_1px_0_0_var(--color-parchment-200)]",
        className,
      )}
      {...props}
    />
  );
}
