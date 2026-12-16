import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { DEFAULT_POPOVER_PLACEMENT } from './popover.constants';
import styles from './popover.module.css';
import type { PopoverProps } from './popover.types';
import { attachRef, measurePosition, type PopoverPosition } from './popover.utils';

export type { PopoverProps, PopoverPlacement } from './popover.types';

/** Caixa ancorada que fecha com Esc e clique fora e nunca some sozinha. */
export function Popover({
  open,
  onClose,
  label,
  anchor = null,
  placement = DEFAULT_POPOVER_PLACEMENT,
  closeOnOutside = true,
  closeOnScroll = false,
  className,
  style,
  children,
  ref,
  onKeyDown,
  ...rest
}: PopoverProps) {
  const box = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<PopoverPosition | null>(null);
  const attachBox = useCallback(
    (node: HTMLDivElement) => {
      box.current = node;
      const detach = attachRef(ref, node);
      return () => {
        box.current = null;
        detach();
      };
    },
    [ref],
  );

  useLayoutEffect(() => {
    if (!open || !anchor) return;
    setPosition(measurePosition(anchor, box.current, placement));
  }, [open, anchor, placement]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: { preventDefault(): void; stopPropagation(): void }) => {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      anchor?.focus();
    };
    const onDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (closeOnOutside && !box.current?.contains(target) && !anchor?.contains(target)) onClose();
    };
    const onDocumentKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && anchor && !box.current?.contains(event.target as Node))
        dismiss(event);
    };
    document.addEventListener('mousedown', onDown);
    // Na captura, para o Esc fechar a caixa antes de chegar ao diálogo em volta da âncora.
    document.addEventListener('keydown', onDocumentKey, true);
    if (closeOnScroll) window.addEventListener('scroll', onClose, { passive: true, once: true });
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onDocumentKey, true);
      window.removeEventListener('scroll', onClose);
    };
  }, [open, anchor, closeOnOutside, closeOnScroll, onClose]);

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    onClose();
    anchor?.focus();
  }

  if (!open) return null;

  const dialog = (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- o Esc fecha a caixa, vindo de qualquer controle dela
    <div
      {...rest}
      ref={attachBox}
      role="dialog"
      aria-modal="false"
      aria-label={label}
      className={[styles.root, anchor ? styles.fixed : styles.inline, className]
        .filter(Boolean)
        .join(' ')}
      style={anchor ? { ...(position ?? { visibility: 'hidden' }), ...style } : style}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
  // Um `<dialog>` modal cobre e bloqueia o resto da página: a caixa precisa ficar dentro dele.
  return anchor ? createPortal(dialog, anchor.closest('dialog') ?? document.body) : dialog;
}
