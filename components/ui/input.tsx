"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full h-10 px-3 rounded-md border border-[var(--color-line)] bg-[var(--color-card)] text-[var(--color-ink)] text-[13px] font-sans outline-none transition-colors placeholder:text-[var(--color-ink4)] focus:border-[var(--color-accent)] disabled:opacity-50",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-xs font-semibold text-[var(--color-ink3)] block mb-1.5 tracking-wide",
      className
    )}
    {...props}
  />
));
Label.displayName = "Label";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "w-full h-10 px-3 rounded-md border border-[var(--color-line)] bg-[var(--color-card)] text-[var(--color-ink)] text-[13px] font-sans outline-none transition-colors focus:border-[var(--color-accent)]",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";
