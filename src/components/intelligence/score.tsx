"use client";

import { useId } from "react";
import { cn } from "../../lib/utils";
import { formatPercent } from "../../lib/format";
import { ConfidenceBadge } from "../data/confidence-badge";
import type { ConfidenceLevel } from "../../lib/format";

export type ScoreFactor = {
  label: string;
  /** Contribution en points au score final (peut être négative). */
  contribution: number;
  /** Explication courte — obligatoire : un facteur muet ne sert personne. */
  detail: string;
};

export type ScoreProps = {
  /** Score global 0–100. */
  value: number;
  label: string;
  /** Facteurs explicatifs, triés par contribution absolue décroissante par l'appelant. */
  factors: ScoreFactor[];
  confidence: ConfidenceLevel;
  /** Verbe de lecture (défaut « Score Tivela »). */
  caption?: string;
  className?: string;
};

const ARC_RADIUS = 44;
const ARC_CIRCUMFERENCE = Math.PI * ARC_RADIUS; // demi-cercle

/**
 * Intelligence · Score explicable — un chiffre ne sort jamais sans ses raisons.
 * La jauge se lit d'un coup d'œil ; les facteurs se lisent au détail ; la confiance s'affiche toujours.
 */
export function Score({ value, label, factors, confidence, caption = "Score Tivela", className }: ScoreProps) {
  const gaugeId = useId();
  const clamped = Math.max(0, Math.min(100, value));
  const filled = (clamped / 100) * ARC_CIRCUMFERENCE;

  return (
    <figure className={cn("flex w-full max-w-sm flex-col gap-4", className)}>
      <div className="flex flex-col items-center" role="img" aria-label={`${caption} : ${clamped} sur 100.`}>
        <svg viewBox="0 0 100 56" className="w-40" aria-hidden>
          <path
            d={`M 6 50 A ${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 94 50`}
            fill="none"
            stroke="var(--muted)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            id={gaugeId}
            d={`M 6 50 A ${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 94 50`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${filled} ${ARC_CIRCUMFERENCE}`}
            style={{ transition: "stroke-dasharray 600ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
          <text x="50" y="44" textAnchor="middle" className="fill-foreground tv-num text-xl font-semibold" style={{ fontSize: "17px" }}>
            {clamped}
          </text>
        </svg>
        <figcaption className="mt-1 flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">{label}</span>
          <ConfidenceBadge level={confidence} />
        </figcaption>
      </div>

      <div className="flex flex-col gap-2" aria-label="Facteurs du score">
        {factors.map((factor) => {
          const width = Math.min(100, Math.abs(factor.contribution) * 2);
          const positive = factor.contribution >= 0;
          return (
            <div key={factor.label} className="group flex flex-col gap-1" title={factor.detail}>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="truncate text-foreground">{factor.label}</span>
                <span className={cn("tv-num tabular-nums font-medium", positive ? "text-success" : "text-danger")}>
                  {positive ? "+" : "−"}
                  {Math.abs(factor.contribution)} pts
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn("h-full rounded-full", positive ? "bg-success" : "bg-danger")}
                  style={{ width: `${width}%`, marginInlineStart: positive ? 0 : `${100 - width}%` }}
                />
              </div>
              <p className="hidden text-xs text-muted-foreground group-hover:block">{factor.detail}</p>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

export type KpiProps = {
  label: string;
  value: string;
  /** Tendance en % sur la période — affichée comme un delta, honnête. */
  trend?: number;
  trendLabel?: string;
  /** Niveau de vigilance : une alerte douce sans bloquer la lecture. */
  alertLevel?: "info" | "warning" | "danger";
  alertLabel?: string;
  className?: string;
};

const ALERT_TONE = {
  info: "bg-info-soft text-info",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
} as const;

/**
 * Intelligence · Indicateur vigilant — la valeur, sa tendance, et son signal d'alerte
 * sur une seule ligne. Quand le seuil est dépassé, on le voit avant de lire.
 */
export function Kpi({ label, value, trend, trendLabel, alertLevel, alertLabel, className }: KpiProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="tv-num text-2xl font-semibold tracking-tight text-foreground">{value}</span>
        {trend != null && (
          <span
            className={cn(
              "tv-num text-xs font-medium tabular-nums",
              trend >= 0 ? "text-success" : "text-danger"
            )}
          >
            {formatPercent(trend, { signed: true, decimals: 1 })}
            {trendLabel ? ` · ${trendLabel}` : null}
          </span>
        )}
        {alertLevel && alertLabel && (
          <span
            className={cn("rounded-full px-2 py-0.5 text-xs font-medium", ALERT_TONE[alertLevel])}
            role="status"
          >
            {alertLabel}
          </span>
        )}
      </span>
    </div>
  );
}
