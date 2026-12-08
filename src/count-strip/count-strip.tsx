import { defaultFormatValue } from '../chart-core/format.utils';
import styles from './count-strip.module.css';
import type { CountStripProps } from './count-strip.types';

const formatCount = defaultFormatValue();

export function CountStrip({ items, label, className, ...rest }: CountStripProps) {
  return (
    <div
      {...rest}
      role="group"
      aria-label={label}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      <ul className={styles.list}>
        {items.map((item) => {
          const content = (
            <>
              <span>{item.label}</span>{' '}
              <span className={styles.count}>{formatCount(item.count)}</span>
            </>
          );
          return (
            <li key={item.id}>
              {item.onSelect ? (
                <button
                  type="button"
                  className={[styles.item, styles.button].join(' ')}
                  onClick={item.onSelect}
                >
                  {content}
                </button>
              ) : (
                <span className={styles.item}>{content}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export type { CountStripItem, CountStripProps } from './count-strip.types';
