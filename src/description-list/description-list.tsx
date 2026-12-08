import styles from './description-list.module.css';
import type { DescriptionListProps } from './description-list.types';

export type { DescriptionListItem, DescriptionListProps } from './description-list.types';

export function DescriptionList({ items, className, ...rest }: DescriptionListProps) {
  return (
    <dl {...rest} className={[styles.root, className].filter(Boolean).join(' ')}>
      {items.map((item, index) => (
        <div key={String(index) + '-' + item.label} className={styles.row}>
          <dt className={styles.label}>{item.label}</dt>
          <dd className={styles.value}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
