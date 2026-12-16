import { Fragment } from 'react';
import { Kbd } from '../kbd/kbd';
import styles from './shortcut-legend.module.css';
import type { ShortcutLegendProps } from './shortcut-legend.types';

/** Lista de atalhos, com as teclas e o que cada um faz. */
export function ShortcutLegend({
  label,
  items,
  layout = 'inline',
  className,
  ...rest
}: ShortcutLegendProps) {
  return (
    <ul
      {...rest}
      aria-label={label}
      data-layout={layout}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      {items.map((item) => (
        <li key={`${item.keys.join('+')}:${item.description}`} className={styles.item}>
          <span className={styles.keys}>
            {item.keys.map((key, index) => (
              <Fragment key={`${String(index)}:${key}`}>
                {index > 0 ? <span aria-hidden="true">+</span> : null}
                <Kbd>{key}</Kbd>
              </Fragment>
            ))}
          </span>
          <span>{item.description}</span>
        </li>
      ))}
    </ul>
  );
}

export type { ShortcutItem, ShortcutLegendProps } from './shortcut-legend.types';
