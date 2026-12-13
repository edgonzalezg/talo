import { format, parseISO } from "date-fns";

const LOCALE = "en-US";

const money = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "USD",
});

const wholeMoney = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const compact = new Intl.NumberFormat(LOCALE, {
  notation: "compact",
  maximumFractionDigits: 1,
});

const integer = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 });

/** Formats an amount of dollars, with cents unless `whole` is set. */
export function formatMoney(value: number, { whole = false } = {}) {
  return (whole ? wholeMoney : money).format(value);
}

/** Formats a count with thousands separators. */
export function formatNumber(value: number) {
  return integer.format(value);
}

/** Formats a count in short form, such as `12.4K`. */
export function formatCompact(value: number) {
  return compact.format(value);
}

/** Formats a ratio as a percentage, such as `0.042` as `4.2%`. */
export function formatPercent(ratio: number, digits = 1) {
  return `${(ratio * 100).toFixed(digits)}%`;
}

/** Formats a ratio with an explicit sign, such as `+4.2%`. */
export function formatDelta(ratio: number) {
  const sign = ratio > 0 ? "+" : ratio < 0 ? "−" : "";
  return `${sign}${Math.abs(ratio * 100).toFixed(1)}%`;
}

/** Formats an ISO date with a date-fns pattern. */
export function formatDate(iso: string, pattern = "MMM d, yyyy") {
  return format(parseISO(iso), pattern);
}

/** Formats a size in bytes using decimal units. */
export function formatBytes(bytes: number) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000;
    unit += 1;
  }
  return `${value >= 10 || unit === 0 ? Math.round(value) : value.toFixed(1)} ${units[unit]}`;
}
