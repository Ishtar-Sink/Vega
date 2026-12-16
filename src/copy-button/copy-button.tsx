import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_COPY_BUTTON_LABEL,
  DEFAULT_COPY_BUTTON_LABELS,
  FEEDBACK_MS,
} from './copy-button.constants';
import styles from './copy-button.module.css';
import type { CopyButtonLabels, CopyButtonProps } from './copy-button.types';

/** Botão que copia um texto, troca o ícone por um check e anuncia o resultado. */
export function CopyButton({
  text,
  label = DEFAULT_COPY_BUTTON_LABEL,
  labels,
  className,
  style,
  ...rest
}: CopyButtonProps) {
  const [result, setResult] = useState<keyof CopyButtonLabels | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const texts = { ...DEFAULT_COPY_BUTTON_LABELS, ...labels };

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );

  function announce(next: keyof CopyButtonLabels) {
    setResult(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setResult(null);
    }, FEEDBACK_MS);
  }

  async function copy() {
    // Fora de HTTPS o navegador não oferece a área de transferência, o que o tipo do DOM não diz.
    const clipboard = navigator.clipboard as Clipboard | undefined;
    if (!clipboard) {
      announce('failed');
      return;
    }
    try {
      await clipboard.writeText(typeof text === 'function' ? text() : text);
      announce('copied');
    } catch {
      announce('failed');
    }
  }

  return (
    <span className={[styles.root, className].filter(Boolean).join(' ')} style={style}>
      <button
        {...rest}
        type="button"
        aria-label={label}
        className={styles.button}
        data-copied={result === 'copied' ? '' : undefined}
        onClick={() => {
          void copy();
        }}
      >
        <span aria-hidden="true" className={styles.icon}>
          {result === 'copied' ? (
            <svg
              data-icon="check"
              viewBox="0 0 16 16"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8.5l3.5 3.5L13 4.5" />
            </svg>
          ) : (
            <svg
              data-icon="copy"
              viewBox="0 0 16 16"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            >
              <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
              <path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" />
            </svg>
          )}
        </span>
      </button>
      <span role="status" className={styles.visuallyHidden}>
        {result ? texts[result] : ''}
      </span>
    </span>
  );
}

export type { CopyButtonLabels, CopyButtonProps } from './copy-button.types';
