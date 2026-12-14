"use client";

import * as React from "react";

export const FALLBACK_CHART_COLORS = ["#B5471F", "#D98A63", "#8A6B4F", "#4A3F34", "#1F7A4D"] as const;

/**
 * Reads the theme's chart palette from CSS variables.
 * Recharts needs concrete color strings, so we resolve --chart-1..5 at runtime
 * and update when data-theme or data-accent changes.
 */
export function useChartPalette(): string[] {
  const [colors, setColors] = React.useState<string[]>([...FALLBACK_CHART_COLORS]);

  React.useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.documentElement);
      const next = [1, 2, 3, 4, 5].map(
        (i) =>
          style.getPropertyValue(`--chart-${i}`).trim() ||
          FALLBACK_CHART_COLORS[i - 1] ||
          "#B5471F"
      );
      setColors(next);
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-accent"],
    });
    return () => observer.disconnect();
  }, []);

  return colors;
}
