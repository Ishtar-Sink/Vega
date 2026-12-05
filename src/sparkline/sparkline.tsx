import { DEFAULT_CHART_LABELS } from '../chart-core/chart-core.constants';
import { defaultFormatValue } from '../chart-core/format.utils';
import { linePath } from '../chart-core/path.utils';
import { seriesColor } from '../chart-core/series.utils';
import {
  DEFAULT_SPARKLINE_SLOT,
  LAST_VALUE_TEXT,
  VIEWBOX_HEIGHT,
  VIEWBOX_WIDTH,
} from './sparkline.constants';
import styles from './sparkline.module.css';
import type { SparklineProps } from './sparkline.types';
import { directionOf, sparkPoints } from './sparkline.utils';

export function Sparkline({
  data,
  label,
  colorSlot = DEFAULT_SPARKLINE_SLOT,
  formatValue,
  labels,
  className,
  ...rest
}: SparklineProps) {
  const texts = { ...DEFAULT_CHART_LABELS, ...labels };
  const format = formatValue ?? defaultFormatValue();
  const points = sparkPoints(data);
  const last = points.at(-1);
  const first = data[0];
  const lastValue = data.at(-1);
  if (last === undefined || first === undefined || lastValue === undefined) return null;
  const trend = texts[directionOf(lastValue - first)];
  const stroke = seriesColor(colorSlot);

  return (
    <svg
      aria-label={`${label}: ${trend}, ${LAST_VALUE_TEXT} ${format(lastValue)}`}
      {...rest}
      role="img"
      viewBox={`0 0 ${String(VIEWBOX_WIDTH)} ${String(VIEWBOX_HEIGHT)}`}
      preserveAspectRatio="none"
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      <path data-line className={styles.line} d={linePath(points)} style={{ stroke }} />
      <path
        data-last
        className={styles.end}
        d={`M${String(last.x)},${String(last.y)}h0`}
        style={{ stroke }}
      />
    </svg>
  );
}

export type { SparklineProps } from './sparkline.types';
