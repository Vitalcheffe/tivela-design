"use client";

import { Select, SelectContent, SelectItem, SelectTrigger } from "../ui/select";
import { cn } from "../../lib/utils";

export type PeriodOption = { value: string; label: string };

export type PeriodControlProps = {
  options: PeriodOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  ariaLabel?: string;
};

export function PeriodControl({
  options,
  value,
  onValueChange,
  className,
  ariaLabel = "Période",
}: PeriodControlProps) {
  const current = options.find((option) => option.value === value);
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger size="sm" className={cn("min-w-44", className)} aria-label={ariaLabel}>
        <span className="truncate">{current?.label ?? "Période"}</span>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
