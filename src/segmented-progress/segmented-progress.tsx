import styles from './segmented-progress.module.css';
import type { SegmentedProgressProps } from './segmented-progress.types';
import { describeSegment, describeSegments } from './segmented-progress.utils';

/** Barra dividida por estado, com legenda; os segmentos viram botões com `onSegmentClick`. */
export function SegmentedProgress({
  label,
  segments,
  legend = 'below',
  onSegmentClick,
  className,
  ...rest
}: SegmentedProgressProps) {
  const drawn = segments.filter((segment) => segment.value > 0);
  const interactive = onSegmentClick !== undefined;
  const root = [styles.root, legend === 'inline' ? styles.inline : null, className]
    .filter(Boolean)
    .join(' ');

  const bar = (
    <div
      className={[styles.bar, interactive ? styles.interactive : null].filter(Boolean).join(' ')}
      role={interactive ? 'group' : 'img'}
      aria-label={describeSegments(label, segments)}
    >
      {drawn.map((segment) =>
        interactive ? (
          <button
            key={segment.id}
            type="button"
            className={styles.segment}
            data-tone={segment.tone}
            style={{ flexGrow: segment.value }}
            aria-label={describeSegment(segment)}
            onClick={() => {
              onSegmentClick(segment.id);
            }}
          />
        ) : (
          <span
            key={segment.id}
            className={styles.segment}
            data-tone={segment.tone}
            style={{ flexGrow: segment.value }}
          />
        ),
      )}
    </div>
  );

  return (
    <div {...rest} className={root} data-legend={legend}>
      {bar}
      {legend === 'none' ? null : (
        <ul className={styles.legend}>
          {segments.map((segment) => (
            <li key={segment.id} className={styles.legendItem}>
              <span className={styles.mark} data-tone={segment.tone} aria-hidden="true" />
              {segment.label} {segment.value}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export type {
  ProgressSegment,
  SegmentTone,
  SegmentedProgressProps,
} from './segmented-progress.types';
