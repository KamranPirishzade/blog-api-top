import { useId, type ComponentProps } from "react";
import { cn } from "@/utils/cn.ts";
import { describedBy } from "@/utils/describedBy.ts";
import { FormField } from "@/components/ui/FormField.tsx";

type InputProps = ComponentProps<"input"> & {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
};

export function Input({
  label,
  hint,
  error,
  id,
  required,
  className,
  containerClassName,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <FormField
      id={inputId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={containerClassName}
    >
      <input
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(inputId, error, hint)}
        className={cn(
          "h-10 w-full rounded-sm border bg-white/70 px-3 text-sm text-ink-900 placeholder:text-ink-400",
          "transition-[border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none",
          "focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:bg-parchment-100",
          error
            ? "border-crimson-500 focus:ring-crimson-500"
            : "border-parchment-400 focus:border-gold-500 focus:ring-gold-500",
          className,
        )}
        {...props}
      />
    </FormField>
  );
}
