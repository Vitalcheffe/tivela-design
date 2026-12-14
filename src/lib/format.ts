export const MISSING = "—";
const NBSP = "\u00A0";

export type DataKind = "real" | "estimated";
export type ConfidenceLevel = "high" | "medium" | "low";

export const DATA_KIND_LABEL: Record<DataKind, string> = {
  real: "Données réelles",
  estimated: "Estimation",
};

export const CONFIDENCE_LABELS: Record<ConfidenceLevel, string> = {
  high: "Confiance élevée",
  medium: "Confiance moyenne",
  low: "Confiance limitée",
};

export const CONFIDENCE_DESCRIPTIONS: Record<ConfidenceLevel, string> = {
  high: "Données complètes et récentes.",
  medium: "Données partielles ou de plus de 12 mois.",
  low: "Données rares ou anciennes : à interpréter avec prudence.",
};

export function isMissing(value: unknown): value is null | undefined {
  return value === null || value === undefined || (typeof value === "number" && !Number.isFinite(value));
}

const nf = (options?: Intl.NumberFormatOptions) => new Intl.NumberFormat("fr-FR", options);

export function formatNumber(
  value: number | null | undefined,
  options: { decimals?: number; compact?: boolean } = {}
): string {
  if (isMissing(value)) return MISSING;
  const { decimals = 0, compact = false } = options;
  if (compact) {
    const abs = Math.abs(value);
    if (abs >= 1_000_000) return `${nf({ maximumFractionDigits: 2 }).format(value / 1_000_000)}${NBSP}M`;
    if (abs >= 10_000) return `${nf({ maximumFractionDigits: 1 }).format(value / 1_000)}${NBSP}k`;
  }
  return nf({ maximumFractionDigits: decimals }).format(value);
}

/** Montants en dirhams. Règle famille : jamais de "k" pour un prix immobilier, "M" à partir d'un million. */
export function formatMAD(
  value: number | null | undefined,
  options: { decimals?: number; compact?: boolean } = {}
): string {
  if (isMissing(value)) return MISSING;
  const { decimals = 0, compact = false } = options;
  if (compact && Math.abs(value) >= 1_000_000) {
    return `${nf({ maximumFractionDigits: 2 }).format(value / 1_000_000)}${NBSP}M${NBSP}MAD`;
  }
  return `${nf({ maximumFractionDigits: decimals }).format(value)}${NBSP}MAD`;
}

export function formatPricePerM2(value: number | null | undefined): string {
  if (isMissing(value)) return MISSING;
  return `${formatMAD(value)}${NBSP}/m²`;
}

export function formatPercent(
  value: number | null | undefined,
  options: { decimals?: number; signed?: boolean } = {}
): string {
  if (isMissing(value)) return MISSING;
  const { decimals = 1, signed = false } = options;
  const sign = signed && value > 0 ? "+" : "";
  return `${sign}${nf({ maximumFractionDigits: decimals }).format(value)}${NBSP}%`;
}

export function formatSurface(value: number | null | undefined, unit = "m²"): string {
  if (isMissing(value)) return MISSING;
  return `${formatNumber(value)}${NBSP}${unit}`;
}

export function formatDate(
  input: Date | string | number,
  style: "short" | "long" | "month" = "short"
): string {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return MISSING;
  if (style === "month") {
    return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(date);
  }
  if (style === "long") {
    return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(date);
  }
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

export type PeriodRef = { year: number; quarter?: number; month?: number; label?: string };

export function formatPeriod(period?: PeriodRef | null): string {
  if (!period) return MISSING;
  if (period.label) return period.label;
  if (period.quarter) return `T${period.quarter}${NBSP}${period.year}`;
  if (period.month) {
    const month = new Intl.DateTimeFormat("fr-FR", { month: "long" }).format(
      new Date(period.year, period.month - 1, 1)
    );
    return `${month} ${period.year}`;
  }
  return String(period.year);
}

/** Intervalle d'incertitude, affiché avec un tiret demi-cadratin. */
export function formatInterval(
  low: number | null | undefined,
  high: number | null | undefined,
  format: (value: number) => string = formatMAD
): string {
  const hasLow = low != null && Number.isFinite(low);
  const hasHigh = high != null && Number.isFinite(high);
  if (!hasLow && !hasHigh) return MISSING;
  if (!hasHigh && hasLow) return format(low);
  if (!hasLow && hasHigh) return format(high);
  return `${format(low as number)}${NBSP}–${NBSP}${format(high as number)}`;
}

/** Formate une valeur d'axe : pas de "k", des milliers lisibles. */
export function formatAxisNumber(value: number | null | undefined): string {
  if (isMissing(value)) return MISSING;
  if (Math.abs(value) >= 1_000_000) {
    return `${nf({ maximumFractionDigits: 2 }).format(value / 1_000_000)}${NBSP}M`;
  }
  return nf({ maximumFractionDigits: 0 }).format(value);
}
