import { useId } from 'react';
import styles from './chart-tooltip.module.css';
import type { ChartTooltipProps } from './chart-tooltip.types';

export type { ChartTooltipItem, ChartTooltipProps } from './chart-tooltip.types';

/** Dica de um gráfico: a categoria e, por série, a cor, o nome e o valor. Só apresentação. */
export function ChartTooltip({
  title,
  items,
  x,
  y,
  id,
  className,
  style,
  ...rest
}: ChartTooltipProps) {
  const fallbackId = useId();
  return (
    <div
      {...rest}
      id={id ?? fallbackId}
      role="tooltip"
      className={[styles.root, className].filter(Boolean).join(' ')}
      style={{ ...style, left: x, top: y }}
    >
      <p className={styles.title}>{title}</p>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.key} className={styles.item}>
            <span
              data-swatch
              aria-hidden="true"
              className={styles.swatch}
              style={{ background: item.color }}
            />
            <span data-name className={styles.name}>
              {item.name}
            </span>
            <span data-value className={styles.value}>
              {item.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
