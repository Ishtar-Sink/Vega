const UNITS = ['B', 'KB', 'MB', 'GB'] as const;
const STEP = 1024;

/** Tamanho legível, com uma casa decimal a partir de KB, no formato do `locale`. */
export function formatSize(bytes: number, locale: string): string {
  let value = bytes;
  let unit: (typeof UNITS)[number] = UNITS[0];
  for (const next of UNITS.slice(1)) {
    if (value < STEP) break;
    value /= STEP;
    unit = next;
  }
  const maximumFractionDigits = unit === 'B' ? 0 : 1;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits }).format(value)} ${unit}`;
}
