import styles from './board-card.module.css';
import type { BoardCardProps } from './board-card.types';

export type { BoardCardProps } from './board-card.types';

export function BoardCard({
  eyebrow,
  meta,
  title,
  facts,
  href,
  className,
  ...rest
}: BoardCardProps) {
  const body = (
    <>
      {eyebrow || meta ? (
        <p className={styles.top}>
          {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
          {meta ? <span className={styles.meta}>{meta}</span> : null}
        </p>
      ) : null}
      <p className={styles.title}>{title}</p>
      {facts && facts.length > 0 ? (
        <ul className={styles.facts}>
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      ) : null}
    </>
  );
  return (
    <div {...rest} className={[styles.root, className].filter(Boolean).join(' ')}>
      {href ? (
        <a href={href} className={[styles.content, styles.link].join(' ')}>
          {body}
        </a>
      ) : (
        <div className={styles.content}>{body}</div>
      )}
    </div>
  );
}
