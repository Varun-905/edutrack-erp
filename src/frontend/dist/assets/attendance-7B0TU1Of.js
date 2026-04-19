function getAttendanceColor(pct) {
  if (pct >= 90) return "text-emerald-600";
  if (pct >= 75) return "text-amber-600";
  return "text-red-600";
}
function getAttendanceBadgeClass(pct) {
  if (pct >= 85) return "status-badge-good";
  if (pct >= 75) return "status-badge-warning";
  return "status-badge-critical";
}
function getAttendanceLabel(pct) {
  if (pct >= 90) return "High";
  if (pct >= 75) return "Satisfactory";
  return "Low";
}
function formatDate(ts) {
  const ms = Number(ts / BigInt(1e6));
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
export {
  getAttendanceLabel as a,
  formatDate as b,
  getAttendanceColor as c,
  formatCurrency as f,
  getAttendanceBadgeClass as g
};
