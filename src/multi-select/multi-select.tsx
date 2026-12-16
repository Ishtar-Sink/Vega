import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { attachRef, shiftIntoView } from '../popover/popover.utils';
import styles from './multi-select.module.css';
import type { MultiSelectProps } from './multi-select.types';

export type {
  MultiSelectOption,
  MultiSelectProps,
  MultiSelectShortcut,
} from './multi-select.types';

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Filtro de seleção múltipla em menu suspenso: gatilho com o resumo, atalhos e uma caixa por opção. */
export function MultiSelect({
  label,
  options,
  selected,
  onChange,
  summary,
  shortcuts = [],
  className,
  ref,
  ...rest
}: MultiSelectProps) {
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const attachRoot = useCallback(
    (node: HTMLDivElement) => {
      root.current = node;
      const detach = attachRef(ref, node);
      return () => {
        root.current = null;
        detach();
      };
    },
    [ref],
  );

  const items = () =>
    Array.from(menu.current?.querySelectorAll<HTMLElement>('button, input') ?? []);

  function close(returnFocus: boolean) {
    setOpen(false);
    if (returnFocus) trigger.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    shiftIntoView(menu.current);
    items()[0]?.focus();
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer, true);
    return () => {
      document.removeEventListener('pointerdown', onPointer, true);
    };
  }, [open]);

  function toggle(value: string) {
    onChange(
      options
        .map((option) => option.value)
        .filter((other) =>
          other === value ? !selected.includes(value) : selected.includes(other),
        ),
    );
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const list = items();
    const index = list.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'ArrowDown') list[(index + 1) % list.length]?.focus();
    else if (event.key === 'ArrowUp') list[(index - 1 + list.length) % list.length]?.focus();
    else if (event.key === 'Enter' && document.activeElement instanceof HTMLInputElement)
      document.activeElement.click();
    else if (event.key === 'Escape') close(true);
    else if (event.key === 'Tab') {
      close(false);
      return;
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <div {...rest} ref={attachRoot} className={[styles.root, className].filter(Boolean).join(' ')}>
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          setOpen((current) => !current);
        }}
      >
        <span className={styles.label}>{label}:</span>{' '}
        <span className={styles.summary}>{summary}</span>
        <span className={styles.chevron} data-open={open}>
          <ChevronIcon />
        </span>
      </button>
      {open ? (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- as setas, o Esc e o Tab vêm dos controles da lista
        <div
          ref={menu}
          id={menuId}
          role="group"
          aria-label={label}
          className={styles.menu}
          onKeyDown={onKeyDown}
        >
          {shortcuts.length > 0 ? (
            <div className={styles.shortcuts}>
              {shortcuts.map((shortcut) => (
                <button
                  key={shortcut.label}
                  type="button"
                  className={styles.shortcut}
                  onClick={() => {
                    onChange([...shortcut.values]);
                  }}
                >
                  {shortcut.label}
                </button>
              ))}
            </div>
          ) : null}
          <ul className={styles.options}>
            {options.map((option) => (
              <li key={option.value}>
                <label className={styles.option}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={selected.includes(option.value)}
                    onChange={() => {
                      toggle(option.value);
                    }}
                  />
                  {option.label}
                </label>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
