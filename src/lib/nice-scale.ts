/**
 * Nice scale for chart axes: rounded domain + clean ticks.
 * Keeps the same axis language across every Tivela product.
 */
export function niceScale(
  values: number[],
  { startAtZero = false }: { startAtZero?: boolean } = {}
): { domain: [number, number]; ticks: number[] } {
  if (values.length === 0) {
    return { domain: [0, 1], ticks: [0, 0.5, 1] };
  }

  let min = Math.min(...values);
  let max = Math.max(...values);

  if (startAtZero && min >= 0) min = 0;
  if (min === max) {
    const pad = Math.abs(max) * 0.05 || 1;
    min -= pad;
    max += pad;
  }

  const span = max - min;
  const rough = span / 4;
  const magnitude = 10 ** Math.floor(Math.log10(rough || 1));
  const residual = rough / magnitude || 1;
  const candidates = [1, 2, 2.5, 5, 10];
  const step = candidates.reduce(
    (best, candidate) => (Math.abs(candidate - residual) < Math.abs(best - residual) ? candidate : best),
    1
  ) * magnitude;

  const niceMin = startAtZero && min >= 0 ? 0 : Math.floor(min / step) * step;
  const niceMax = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let value = niceMin; value <= niceMax + step * 0.001; value += step) {
    ticks.push(Math.round(value * 1000) / 1000);
  }

  return { domain: [niceMin, niceMax], ticks };
}
