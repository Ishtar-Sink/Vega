import { DEFAULT_CHART_LABELS } from '../chart-core/chart-core.constants';
import { defaultFormatValue } from '../chart-core/format.utils';
import { Sparkline } from '../sparkline/sparkline';
import { DELTA_ICONS } from './stat-card.constants';
import styles from './stat-card.module.css';
import type { StatCardProps } from './stat-card.types';
import { describeDelta } from './stat-card.utils';

export function StatCard({
  label,
  value,
  delta,
  trend,
  formatValue,
  formatDelta,
  labels,
  highlight = false,
  className,
  ...rest
}: StatCardProps) {
  const texts = { ...DEFAULT_CHART_LABELS, ...labels };
  const format = formatValue ?? defaultFormatValue();
  const change = delta === undefined ? null : describeDelta(delta, texts, formatDelta ?? format);
  const Icon = change ? DELTA_ICONS[change.direction] : null;

  return (
    <div
      {...rest}
      className={[styles.root, highlight && styles.highlight, className].filter(Boolean).join(' ')}
    >
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{format(value)}</p>
      {change && Icon ? (
        <p className={styles.delta} data-direction={change.direction}>
          <Icon size={16} className={styles.icon} />
          <span>{change.text}</span>
        </p>
      ) : null}
      {trend && trend.length > 0 ? (
        <Sparkline
          className={styles.trend}
          data={trend}
          label={label}
          formatValue={format}
          labels={labels}
        />
      ) : null}
    </div>
  );
}

export type { StatCardProps } from './stat-card.types';
