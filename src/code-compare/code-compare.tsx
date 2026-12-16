import { DEFAULT_CODE_BLOCK_LABEL } from '../code-block/code-block.constants';
import { CodeBlock } from '../code-block/code-block';
import styles from './code-compare.module.css';
import type { CodeCompareProps, CodeCompareSide } from './code-compare.types';

function Side({
  label,
  blockLabel = `${DEFAULT_CODE_BLOCK_LABEL}: ${label}`,
  ...block
}: CodeCompareSide) {
  return (
    <section aria-label={label} className={styles.side}>
      <div className={styles.label}>{label}</div>
      <CodeBlock {...block} label={blockLabel} />
    </section>
  );
}

/** Dois blocos de código com rótulo, lado a lado ou empilhados. */
export function CodeCompare({
  before,
  after,
  layout = 'auto',
  className,
  ...rest
}: CodeCompareProps) {
  return (
    <div
      role="group"
      {...rest}
      data-layout={layout}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      {before ? <Side {...before} /> : null}
      <Side {...after} />
    </div>
  );
}

export type { CodeCompareProps, CodeCompareSide } from './code-compare.types';
