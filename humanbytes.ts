/** Format byte counts as human-readable sizes. Zero dependencies. */
const UNITS = ["B", "KB", "MB", "GB", "TB", "PB"];
export function formatBytes(n: number): string {
  for (let i = 0; i < UNITS.length; i++) {
    if (Math.abs(n) < 1024 || i === UNITS.length - 1) {
      return UNITS[i] === "B" ? `${Math.trunc(n)}B` : `${n.toFixed(1)}${UNITS[i]}`;
    }
    n /= 1024;
  }
  return "";
}
