import type { ComponentProps } from "react";
import { cn } from "@/utils/cn.ts";
import { Spinner } from "@/components/ui/Spinner.tsx";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-mint-300 text-navy-900 hover:bg-mint-400",
  secondary: "border border-navy-200 bg-white text-navy-900 hover:bg-mint-50",
  danger: "bg-crimson-100 text-crimson-600 hover:bg-crimson-200",
  ghost: "bg-transparent text-navy-700 hover:bg-mint-50",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  fullWidth = false,
  type = "button",
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-sm font-semibold",
        "transition-[color,background-color,border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-400 focus-visible:ring-offset-1 focus-visible:ring-offset-white",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {isLoading && <Spinner size="sm" label="Loading" />}
      {children}
    </button>
  );
}
