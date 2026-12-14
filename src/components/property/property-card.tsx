"use client";

import type { ReactNode } from "react";
import { Bath, BedDouble, MapPin, Maximize } from "lucide-react";
import { cn } from "../../lib/utils";
import { formatMAD, formatSurface, MISSING, type DataKind } from "../../lib/format";
import { Badge } from "../ui/badge";
import { DataSourceNote } from "../data/data-source-note";

export type PropertySpec = {
  label: string;
  value: string;
};

export type PropertyCardProps = {
  title: string;
  location: string;
  /** Prix en MAD (null = non communiqué). */
  price: number | null;
  priceKind?: DataKind;
  /** Surface en m². */
  surface?: number | null;
  rooms?: number | null;
  bathrooms?: number | null;
  /** Photo : n'importe quel média (<img>, gradient, placeholder). */
  media?: ReactNode;
  specs?: PropertySpec[];
  /** Badge optionnel (score, statut du dossier…). */
  badge?: ReactNode;
  action?: ReactNode;
  className?: string;
};

/**
 * Property · Fiche de bien — la carte immobilière de la famille.
 * Le prix suit formatMAD (jamais « k »), une estimation est signalée comme telle.
 */
export function PropertyCard({
  title,
  location,
  price,
  priceKind = "real",
  surface,
  rooms,
  bathrooms,
  media,
  specs = [],
  badge,
  action,
  className,
}: PropertyCardProps) {
  return (
    <article
      className={cn(
        "group flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md",
        className
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {media ?? (
          <div className="flex size-full items-center justify-center bg-muted text-muted-foreground">
            <Maximize className="size-5" aria-hidden />
          </div>
        )}
        {badge && <div className="absolute left-3 top-3">{badge}</div>}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <header className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3" aria-hidden />
            {location}
          </p>
        </header>

        <div className="flex items-baseline justify-between gap-2">
          <span className="tv-num text-lg font-semibold tracking-tight text-foreground">
            {formatMAD(price)}
          </span>
          {priceKind === "estimated" && <Badge variant="outline">Estimation</Badge>}
        </div>

        {(surface != null || rooms != null || bathrooms != null) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {surface != null && (
              <span className="flex items-center gap-1">
                <Maximize className="size-3" aria-hidden />
                {formatSurface(surface)}
              </span>
            )}
            {rooms != null && (
              <span className="flex items-center gap-1">
                <BedDouble className="size-3" aria-hidden />
                {rooms} chambres
              </span>
            )}
            {bathrooms != null && (
              <span className="flex items-center gap-1">
                <Bath className="size-3" aria-hidden />
                {bathrooms} sdb
              </span>
            )}
          </div>
        )}

        {specs.length > 0 && (
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1 border-t border-border pt-3 text-xs">
            {specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-2">
                <dt className="text-muted-foreground">{spec.label}</dt>
                <dd className="font-medium text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {priceKind === "estimated" && (
          <DataSourceNote kind="estimated" source="estimation Tivela" />
        )}

        {action && <div className="mt-auto pt-1">{action}</div>}
      </div>
    </article>
  );
}
