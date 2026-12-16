import { cloneElement, useId, useState } from 'react';
import { shiftIntoView } from '../popover/popover.utils';
import type { TooltipProps } from './tooltip.types';
import styles from './tooltip.module.css';

export type { TooltipProps } from './tooltip.types';

/** Dica que abre no mouse e no foco, fecha com Esc e deixa o ponteiro passar por cima. */
export function Tooltip({
  content,
  children,
  placement = 'bottom',
  className,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onKeyDown,
  ...rest
}: TooltipProps) {
  const id = useId();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const visible = (hovered || focused) && !dismissed;

  const describedBy = [children.props['aria-describedby'], id].filter(Boolean).join(' ');

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- só observa o mouse, o foco e o Esc do elemento de dentro
    <span
      {...rest}
      className={[styles.root, styles[placement], className].filter(Boolean).join(' ')}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        setHovered(true);
        setDismissed(false);
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event);
        setHovered(false);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        setFocused(true);
        setDismissed(false);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        setFocused(false);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === 'Escape' && visible) setDismissed(true);
      }}
    >
      {visible ? cloneElement(children, { 'aria-describedby': describedBy }) : children}
      {visible ? (
        <span ref={shiftIntoView} id={id} role="tooltip" className={styles.tip}>
          {content}
        </span>
      ) : null}
    </span>
  );
}
