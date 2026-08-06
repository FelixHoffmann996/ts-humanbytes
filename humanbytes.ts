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

/** Parse a human-readable byte size into its byte count. */
export function parseBytes(value: string): number {
  const match = value.trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(B|KB|MB|GB|TB|PB)$/i);
  if (!match) {
    throw new TypeError(`Invalid byte size: ${value}`);
  }

  const amount = Number(match[1]);
  const unit = match[2].toUpperCase();
  const bytes = amount * 1024 ** UNITS.indexOf(unit);
  if (!Number.isFinite(bytes)) {
    throw new RangeError(`Byte size is out of range: ${value}`);
  }
  return bytes;
}
