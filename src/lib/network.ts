interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * True when the visitor asked to save data or is on a very slow connection (2G).
 * Used to defer optional work: background prefetching, analytics and large preview images.
 */
export function isLowData(): boolean {
  if (typeof navigator === "undefined") return false;
  const connection = (navigator as Navigator & { connection?: NetworkInformation })
    .connection;
  if (!connection) return false;
  return Boolean(connection.saveData) || /(^|-)2g$/.test(connection.effectiveType ?? "");
}
