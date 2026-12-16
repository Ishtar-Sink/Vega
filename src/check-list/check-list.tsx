import styles from './check-list.module.css';
import type { CheckListProps, CheckTone } from './check-list.types';

const TONE_PATH: Record<CheckTone, string> = {
  good: 'M3 8.5l3.5 3.5L13 4.5',
  bad: 'M4 4l8 8M12 4l-8 8',
  neutral: 'M4 8h8',
};

function ToneIcon({ tone }: { tone: CheckTone }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={TONE_PATH[tone]} />
    </svg>
  );
}

/** Lista de itens conferidos, com o resultado escrito e o tom bom ou ruim. */
export function CheckList({
  label,
  items,
  active = null,
  onSelect,
  itemTitle,
  className,
  ...rest
}: CheckListProps) {
  return (
    <ul {...rest} aria-label={label} className={[styles.root, className].filter(Boolean).join(' ')}>
      {items.map((item) => {
        const content = (
          <>
            <span className={styles.icon} aria-hidden="true">
              <ToneIcon tone={item.tone} />
            </span>
            <code className={styles.text}>{item.label}</code>{' '}
            <span className={styles.result}>{item.result}</span>
          </>
        );
        return (
          <li key={item.id}>
            {onSelect ? (
              <button
                type="button"
                className={styles.item}
                data-tone={item.tone}
                aria-pressed={active === item.id}
                title={itemTitle}
                onClick={() => {
                  onSelect(item.id);
                }}
              >
                {content}
              </button>
            ) : (
              <div className={styles.item} data-tone={item.tone}>
                {content}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export type { CheckItem, CheckListProps, CheckTone } from './check-list.types';
