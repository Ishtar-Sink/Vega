import type { ChartLabels } from '../chart-core/chart-core.types';
import { directionOf, type TrendDirection } from '../sparkline/sparkline.utils';

/** Texto e direção da variação; a direção sempre aparece em palavra (RN-04). */
export function describeDelta(
  delta: number,
  texts: ChartLabels,
  formatDelta: (v: number) => string,
): { direction: TrendDirection; text: string } {
  const direction = directionOf(delta);
  if (direction === 'noChange') return { direction, text: texts.noChange };
  return { direction, text: `${texts[direction]} ${formatDelta(Math.abs(delta))}` };
}
