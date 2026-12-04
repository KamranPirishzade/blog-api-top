import { useId, type ComponentProps } from "react";
import { cn } from "@/utils/cn.ts";

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  label: string;
  description?: string;
};

export function Checkbox({
  label,
  description,
  id,
  className,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  return (
    <div className={cn("flex items-start gap-3", className)}>
      <input
        id={checkboxId}
        type="checkbox"
        aria-describedby={description ? `${checkboxId}-description` : undefined}
        className="mt-0.5 size-4 rounded border-parchment-400 accent-gold-500 disabled:cursor-not-allowed"
        {...props}
      />
      <div className="flex flex-col">
        <label htmlFor={checkboxId} className="text-sm font-medium text-ink-900">
          {label}
        </label>
        {description && (
          <p id={`${checkboxId}-description`} className="text-sm text-ink-500">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
