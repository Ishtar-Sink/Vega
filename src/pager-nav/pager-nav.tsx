import { ChevronLeftIcon, ChevronRightIcon } from '../icons/interface-icons';
import { DEFAULT_PAGER_NAV_LABELS } from './pager-nav.constants';
import styles from './pager-nav.module.css';
import type { PagerNavProps } from './pager-nav.types';

export function PagerNav({ previous, next, labels, className, ...rest }: PagerNavProps) {
  if (!previous && !next) return null;
  const texts = { ...DEFAULT_PAGER_NAV_LABELS, ...labels };
  return (
    <nav
      {...rest}
      aria-label={texts.navigation}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      {previous ? (
        <a href={previous.href} rel="prev" className={styles.link}>
          <ChevronLeftIcon size={16} className={styles.icon} />
          <span className={styles.text}>
            <span className={styles.direction}>{texts.previous}</span>{' '}
            <span className={styles.label}>{previous.label}</span>
          </span>
        </a>
      ) : null}
      {next ? (
        <a href={next.href} rel="next" className={[styles.link, styles.next].join(' ')}>
          <span className={styles.text}>
            <span className={styles.direction}>{texts.next}</span>{' '}
            <span className={styles.label}>{next.label}</span>
          </span>
          <ChevronRightIcon size={16} className={styles.icon} />
        </a>
      ) : null}
    </nav>
  );
}

export type { PagerNavLabels, PagerNavLink, PagerNavProps } from './pager-nav.types';
