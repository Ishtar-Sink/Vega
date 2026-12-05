import { DEFAULT_LOCALE } from './chart-core.constants';
import type { TimeBucket } from './chart-core.types';

// Tudo em hora local: o fuso de quem vê o gráfico.

/** Início do intervalo que contém a data, em milissegundos. */
export function bucketStart(date: Date, bucket: TimeBucket): number {
  const copy = new Date(date.getTime());
  if (bucket === 'hour') copy.setMinutes(0, 0, 0);
  else copy.setHours(0, 0, 0, 0);
  return copy.getTime();
}

/** Grade regular de intervalos do menor ao maior dado, sem pular intervalo sem dado (CB-09). */
export function timeBuckets(dates: readonly Date[], bucket: TimeBucket): Date[] {
  if (dates.length === 0) return [];
  const times = dates.map((d) => d.getTime());
  const start = bucketStart(new Date(Math.min(...times)), bucket);
  const end = bucketStart(new Date(Math.max(...times)), bucket);
  const buckets: Date[] = [];
  const cursor = new Date(start);
  while (cursor.getTime() <= end) {
    buckets.push(new Date(cursor.getTime()));
    if (bucket === 'hour') cursor.setHours(cursor.getHours() + 1);
    else cursor.setDate(cursor.getDate() + 1);
  }
  return buckets;
}

/** Rótulo do intervalo: hora e minuto, ou dia e mês, no `locale`. */
export function formatBucket(
  date: Date,
  bucket: TimeBucket,
  locale: string = DEFAULT_LOCALE,
): string {
  const options: Intl.DateTimeFormatOptions =
    bucket === 'hour'
      ? { hour: '2-digit', minute: '2-digit' }
      : { day: '2-digit', month: '2-digit' };
  return new Intl.DateTimeFormat(locale, options).format(date);
}
