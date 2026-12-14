"use client";

import * as React from "react";
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "../../lib/utils";
import { formatAxisNumber, formatMAD } from "../../lib/format";
import { niceScale } from "../../lib/nice-scale";
import { useChartPalette } from "../../lib/use-chart-palette";

export type ChartSeries = {
  key: string;
  label: string;
  color?: string;
  dashed?: boolean;
};

type TooltipEntry = { name?: string | number; value?: number | string | null; color?: string };

type ChartTooltipProps = {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
  valueFormatter: (value: number) => string;
};

function ChartTooltip({ active, payload, label, valueFormatter }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 text-xs shadow-md">
      {label != null && <p className="mb-1 font-medium text-foreground">{String(label)}</p>}
      <div className="flex flex-col gap-1">
        {payload.map((entry, index) => (
          <div key={`${String(entry.name)}-${index}`} className="flex items-center gap-2">
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ background: entry.color ?? "var(--accent)" }}
              aria-hidden
            />
            <span className="text-muted-foreground">{entry.name}</span>
            <span className="ml-auto font-medium tabular-nums text-foreground">
              {entry.value == null ? "—" : valueFormatter(Number(entry.value))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export type LineChartProps = {
  data: Array<Record<string, unknown>>;
  xKey: string;
  series: ChartSeries[];
  height?: number;
  valueFormatter?: (value: number) => string;
  tickFormatter?: (value: number) => string;
  showGrid?: boolean;
  className?: string;
};

export function TivelaLineChart({
  data,
  xKey,
  series,
  height = 260,
  valueFormatter = (value) => formatMAD(value),
  tickFormatter = (value) => formatAxisNumber(value),
  showGrid = true,
  className,
}: LineChartProps) {
  const palette = useChartPalette();

  const scale = React.useMemo(() => {
    const values: number[] = [];
    for (const row of data) {
      for (const item of series) {
        const value = row[item.key];
        if (typeof value === "number" && Number.isFinite(value)) values.push(value);
      }
    }
    return niceScale(values);
  }, [data, series]);

  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          {showGrid && <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />}
          <XAxis
            dataKey={xKey}
            tickLine={false}
            axisLine={false}
            dy={6}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          />
          <YAxis
            width={52}
            tickLine={false}
            axisLine={false}
            tickFormatter={tickFormatter}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            domain={scale.domain}
            ticks={scale.ticks}
            allowDecimals={false}
          />
          <Tooltip
            content={<ChartTooltip valueFormatter={valueFormatter} />}
            cursor={{ stroke: "var(--border-strong)", strokeDasharray: "3 3" }}
          />
          {series.map((item, index) => (
            <Line
              key={item.key}
              type="monotone"
              dataKey={item.key}
              name={item.label}
              stroke={item.color ?? palette[index % palette.length]}
              strokeWidth={2}
              strokeDasharray={item.dashed ? "5 5" : undefined}
              dot={false}
              activeDot={{ r: 3, strokeWidth: 0 }}
              isAnimationActive={false}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
