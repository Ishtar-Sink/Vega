import { useId } from 'react';
import { DEFAULT_REVIEW_LABELS, REVIEW_OPTIONS } from './review-checklist.constants';
import styles from './review-checklist.module.css';
import type { ReviewChecklistProps } from './review-checklist.types';

export type {
  ReviewChecklistProps,
  ReviewItem,
  ReviewLabels,
  ReviewValue,
} from './review-checklist.types';

/** Lista de itens a conferir, cada um com os botões de passou, falhou e não se aplica. */
export function ReviewChecklist({
  label,
  items,
  onChange,
  labels,
  className,
  ...rest
}: ReviewChecklistProps) {
  const base = useId();
  const texts = { ...DEFAULT_REVIEW_LABELS, ...labels };
  return (
    <ul {...rest} aria-label={label} className={[styles.root, className].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          <div id={`${base}-${item.id}`} className={styles.context}>
            {item.text}
          </div>
          {item.source ? <span className={styles.source}>{item.source}</span> : null}
          <div role="group" aria-labelledby={`${base}-${item.id}`} className={styles.actions}>
            {REVIEW_OPTIONS.map((option) => (
              <button
                type="button"
                key={option.value}
                aria-pressed={item.value === option.value}
                disabled={item.locked}
                className={[styles.option, styles[option.tone]].join(' ')}
                onClick={() => {
                  onChange(item.id, item.value === option.value ? null : option.value);
                }}
              >
                {texts[option.value]}
              </button>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
