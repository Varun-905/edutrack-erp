/**
 * Returns Tailwind CSS class string for attendance percentage color coding.
 */
export function getAttendanceColor(pct: number): string {
  if (pct >= 90) return "text-emerald-600";
  if (pct >= 75) return "text-amber-600";
  return "text-red-600";
}

/**
 * Returns badge variant class based on attendance percentage.
 */
export function getAttendanceBadgeClass(pct: number): string {
  if (pct >= 85) return "status-badge-good";
  if (pct >= 75) return "status-badge-warning";
  return "status-badge-critical";
}

/**
 * Returns text label for attendance status.
 */
export function getAttendanceLabel(pct: number): string {
  if (pct >= 90) return "High";
  if (pct >= 75) return "Satisfactory";
  return "Low";
}

/**
 * Formats a bigint timestamp (nanoseconds) to a human-readable date string.
 */
export function formatDate(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Formats a bigint timestamp to a time string.
 */
export function formatTime(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Formats a currency value in INR.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
