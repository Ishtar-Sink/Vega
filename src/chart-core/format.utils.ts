import { DEFAULT_LOCALE } from './chart-core.constants';

/** Formatação padrão dos valores no `locale`. */
export function defaultFormatValue(locale: string = DEFAULT_LOCALE): (value: number) => string {
  const format = new Intl.NumberFormat(locale);
  return (value) => format.format(value);
}

/** Nome acessível de cada marca: série, categoria e valor (RF-19). */
export function markLabel(seriesName: string, category: string, formatted: string): string {
  return `${seriesName}, ${category}: ${formatted}`;
}
