export function clampPercent(value: number, max = 20) {
  const normalized = Math.max(0, Math.min(max, value));
  return Math.round(((max - normalized) / max) * 100);
}
