import { useId } from 'react';
import type { CSSProperties } from 'react';
import { CopyButton } from '../copy-button/copy-button';
import { DEFAULT_CODE_BLOCK_LABEL, DEFAULT_COPY_LABEL } from './code-block.constants';
import styles from './code-block.module.css';
import type { CodeBlockProps } from './code-block.types';

/** Bloco de código com legenda, números, linhas realçadas e botão de copiar. */
export function CodeBlock({
  code,
  language,
  caption,
  lineNumbers,
  highlightLines,
  wrap,
  maxLines,
  label = DEFAULT_CODE_BLOCK_LABEL,
  copyLabel = DEFAULT_COPY_LABEL,
  className,
  ...rest
}: CodeBlockProps) {
  const captionId = useId();
  const scrollable = maxLines !== undefined;
  const limit = scrollable ? ({ '--code-max-lines': maxLines } as CSSProperties) : undefined;
  const lines = code === '' ? [] : code.split('\n');

  return (
    <figure
      {...rest}
      className={[styles.root, className].filter(Boolean).join(' ')}
      data-language={language}
      data-wrap={wrap ? 'true' : 'false'}
    >
      {caption ? (
        <figcaption id={captionId} className={styles.caption}>
          {caption}
        </figcaption>
      ) : null}
      <div className={styles.frame}>
        <pre
          className={styles.pre}
          style={limit}
          role={scrollable ? 'region' : undefined}
          tabIndex={scrollable ? 0 : undefined}
          aria-labelledby={caption ? captionId : undefined}
          aria-label={scrollable && !caption ? label : undefined}
          data-scrollable={scrollable ? 'true' : undefined}
        >
          <code>
            {lines.map((line, index) => (
              <span
                key={index}
                className={styles.line}
                data-highlight={highlightLines?.includes(index + 1) ? '' : undefined}
              >
                {lineNumbers ? (
                  <span aria-hidden="true" className={styles.number}>
                    {index + 1}
                  </span>
                ) : null}
                {line}
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
        <CopyButton text={code} label={copyLabel} className={styles.copy} />
      </div>
    </figure>
  );
}

export type { CodeBlockProps } from './code-block.types';
