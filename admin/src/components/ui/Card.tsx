import type { ComponentProps } from "react";
import { cn } from "@/utils/cn.ts";

type CardProps = ComponentProps<"div">;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-sm border border-navy-100 bg-white p-6 shadow-[0_1px_0_0_var(--color-navy-100)]",
        className,
      )}
      {...props}
    />
  );
}
