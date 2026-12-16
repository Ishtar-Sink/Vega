import { useRef } from 'react';
import { IconButton } from '../icon-button/icon-button';
import { ChevronLeftIcon, ChevronRightIcon } from '../icons/interface-icons';
import styles from './app-shell.module.css';
import type { AppShellAsideProps } from './app-shell.types';
import { useTopbarHeight } from './use-topbar-height';

/** Coluna à direita do `AppShell`, com o botão de recolher e expandir. */
export function AppShellAside({ label, mode, onModeChange, text, children }: AppShellAsideProps) {
  const rail = mode === 'rail';
  const ref = useRef<HTMLElement>(null);
  useTopbarHeight(ref);
  return (
    <aside ref={ref} aria-label={label} className={styles.aside}>
      {onModeChange ? (
        <IconButton
          className={styles.asideToggle}
          icon={rail ? <ChevronLeftIcon size={16} /> : <ChevronRightIcon size={16} />}
          aria-label={rail ? text.asideExpand : text.asideCollapse}
          onClick={() => {
            onModeChange(rail ? 'full' : 'rail');
          }}
        />
      ) : null}
      {children}
    </aside>
  );
}
