import styles from './kbd.module.css';
import type { KbdProps } from './kbd.types';

/** Tecla do teclado, para citar atalhos no texto. */
export function Kbd({ className, ...rest }: KbdProps) {
  return <kbd {...rest} className={[styles.root, className].filter(Boolean).join(' ')} />;
}

export type { KbdProps } from './kbd.types';
