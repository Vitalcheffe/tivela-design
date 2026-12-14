"use client";

import { useState } from "react";
import { cn } from "../../lib/utils";
import { formatNumber } from "../../lib/format";

export type MapZone = {
  id: string;
  label: string;
  /** Polygone en coordonnées normalisées 0–100 (une liste de points suffit). */
  polygon: [number, number][];
  /** Valeur de la zone (null = donnée manquante : hachures, jamais zéro). */
  value: number | null;
};

export type MapMarker = {
  id: string;
  label: string;
  /** Position normalisée 0–100. */
  x: number;
  y: number;
};

export type ZoneMapProps = {
  zones: MapZone[];
  markers?: MapMarker[];
  /** Formatteur de la valeur (prix, surface, score…). */
  format?: (value: number) => string;
  /** Unité affichée dans la légende. */
  unit?: string;
  caption?: string;
  className?: string;
};

/**
 * Geography · Zone map — la carte de la famille, en SVG pur : pas de tuile, pas de dépendance.
 * Chaque zone est focusable et lisible au clavier ; une donnée manquante est hachurée, jamais grise « normale ».
 */
export function ZoneMap({
  zones,
  markers = [],
  format = (value) => formatNumber(value),
  unit,
  caption,
  className,
}: ZoneMapProps) {
  const [focused, setFocused] = useState<string | null>(null);

  const withValues = zones.filter((zone) => zone.value != null) as (MapZone & { value: number })[];
  const values = withValues.map((zone) => zone.value);
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 1;
  const span = max - min || 1;

  // Interpolation d'intensité entre muted et accent — la carte parle la couleur du produit.
  const intensity = (value: number) => 0.12 + 0.55 * ((value - min) / span);

  const polygonPath = (polygon: [number, number][]) =>
    polygon.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`).join(" ") + " Z";

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <svg viewBox="0 0 100 100" className="w-full rounded-xl bg-muted/40" role="img" aria-label={caption ?? "Carte des zones"}>
        <defs>
          <pattern id="tv-missing-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="4" stroke="var(--border-strong)" strokeWidth="1.4" />
          </pattern>
        </defs>

        {zones.map((zone) => {
          const isFocused = focused === zone.id;
          const value = zone.value;
          const hasValue = value != null;
          return (
            <path
              key={zone.id}
              d={polygonPath(zone.polygon)}
              fill={value != null ? `color-mix(in oklch, var(--accent) ${Math.round(intensity(value) * 100)}%, var(--card))` : "url(#tv-missing-hatch)"}
              stroke={isFocused ? "var(--accent)" : "var(--border)"}
              strokeWidth={isFocused ? 1.1 : 0.5}
              tabIndex={0}
              role="graphics-symbol"
              aria-label={`${zone.label} : ${value != null ? `${format(value)}${unit ? ` ${unit}` : ""}` : "données manquantes"}`}
              onFocus={() => setFocused(zone.id)}
              onBlur={() => setFocused(null)}
              onMouseEnter={() => setFocused(zone.id)}
              onMouseLeave={() => setFocused(null)}
              style={{ cursor: "pointer", transition: "stroke-width 120ms ease" }}
            />
          );
        })}

        {markers.map((marker) => (
          <g key={marker.id} aria-label={marker.label} role="graphics-symbol">
            <circle cx={marker.x} cy={marker.y} r="1.1" fill="var(--foreground)" />
            <circle cx={marker.x} cy={marker.y} r="2.4" fill="none" stroke="var(--foreground)" strokeWidth="0.35" opacity="0.55" />
            <text
              x={marker.x + 3.4}
              y={marker.y + 1}
              fontSize="3"
              fill="var(--foreground)"
              style={{ paintOrder: "stroke" }}
            >
              {marker.label}
            </text>
          </g>
        ))}
      </svg>

      <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-4 rounded-sm" style={{ background: "color-mix(in oklch, var(--accent) 12%, var(--card))" }} />
          {format(min)}{unit ? ` ${unit}` : ""}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-4 rounded-sm" style={{ background: "color-mix(in oklch, var(--accent) 67%, var(--card))" }} />
          {format(max)}{unit ? ` ${unit}` : ""}
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-4 rounded-sm border border-border-strong"
            style={{ background: "repeating-linear-gradient(45deg, transparent 0 2px, var(--border-strong) 2px 3px)" }}
          />
          Données manquantes
        </span>
      </figcaption>
    </figure>
  );
}
