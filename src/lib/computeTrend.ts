export type ComputeTrendResult = {
  latest: number;
  previous: number;
  rawPercentChange: number;
  trend: string;
};

export function computeTrend<T>(
  series: T[] | null | undefined,
  accessor: (item: T) => number | undefined,
  digits = 1
): ComputeTrendResult {
  const arr = Array.isArray(series) ? series : [];
  const len = arr.length;
  const latest = len > 0 ? (accessor(arr[len - 1]) ?? 0) : 0;
  const previous = len > 1 ? (accessor(arr[len - 2]) ?? 0) : 0;

  const rawPercentChange = previous > 0
    ? ((Number(latest) - Number(previous)) / Number(previous)) * 100
    : 0;

  const trend = Number.isFinite(rawPercentChange)
    ? `${rawPercentChange >= 0 ? '+' : ''}${rawPercentChange.toFixed(digits)}%`
    : '0%';

  return { latest, previous, rawPercentChange, trend };
}
