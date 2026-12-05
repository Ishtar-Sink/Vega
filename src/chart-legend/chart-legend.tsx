import type { CSSProperties } from 'react';
import { DEFAULT_CHART_LABELS } from '../chart-core/chart-core.constants';
import { resolveSeries } from '../chart-core/series.utils';
import styles from './chart-legend.module.css';
import type { ChartLegendProps } from './chart-legend.types';

export type { ChartLegendProps } from './chart-legend.types';

/** Legenda de um gráfico: cada item liga e desliga uma série sem mudar a cor das demais. */
export function ChartLegend<K extends string>({
  series,
  hiddenKeys,
  onToggle,
  labels,
  className,
  ...rest
}: ChartLegendProps<K>) {
  const texts = { ...DEFAULT_CHART_LABELS, ...labels };
  // A cor vem da lista inteira, nunca das séries visíveis (RN-01).
  const { all } = resolveSeries(series, [], texts.others);
  const isVisible = (keys: readonly K[]) => !keys.every((k) => hiddenKeys.includes(k));
  return (
    <ul
      {...rest}
      aria-label={texts.legend}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      {all.map((item) => (
        <li key={item.key}>
          <button
            type="button"
            className={styles.item}
            aria-pressed={isVisible(item.keys)}
            data-series={item.key}
            onClick={() => {
              onToggle(item.keys);
            }}
          >
            <span
              data-swatch
              aria-hidden="true"
              className={styles.swatch}
              style={{ '--swatch': item.color } as CSSProperties}
            />
            <span>{item.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
