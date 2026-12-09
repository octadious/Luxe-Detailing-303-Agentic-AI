"use client";

import { cn } from "@/lib/utils";

type OptionCardProps = {
  label: string;
  sublabel?: string;
  selected: boolean;
  onSelect: () => void;
};

/**
 * Selectable option button used across the estimate steps (vehicle
 * type, service package). A real <button> with aria-pressed, not a div
 * with a click handler.
 */
export function OptionCard({ label, sublabel, selected, onSelect }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex min-h-11 flex-col gap-1 rounded-md border px-5 py-4 text-left transition-colors duration-150 ease-standard",
        selected
          ? "border-accent bg-surface-raised"
          : "border-border bg-surface hover:border-muted",
      )}
    >
      <span className={cn("text-body font-medium", selected ? "text-accent" : "text-foreground")}>
        {label}
      </span>
      {sublabel ? <span className="text-small text-muted">{sublabel}</span> : null}
    </button>
  );
}
