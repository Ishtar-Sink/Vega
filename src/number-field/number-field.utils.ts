export function parse(raw: string): number | null {
  if (raw.trim() === '' || Number.isNaN(Number(raw))) return null;
  return Number(raw);
}

export function clamp(value: number, min?: number, max?: number): number {
  return Math.min(max ?? Infinity, Math.max(min ?? -Infinity, value));
}
