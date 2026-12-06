import { useCallback, useState } from 'react';
import { toggleKeys } from './chart-frame.utils';

/**
 * Séries desligadas do quadro. Com `controlled`, o produto guarda o estado e o quadro só avisa
 * por `onChange`; sem ele, o próprio quadro guarda.
 */
export function useHiddenKeys<K extends string>(
  controlled: readonly K[] | undefined,
  onChange: ((keys: readonly K[]) => void) | undefined,
): [readonly K[], (keys: readonly K[]) => void] {
  const [internal, setInternal] = useState<readonly K[]>([]);
  const hiddenKeys = controlled ?? internal;
  const isControlled = controlled !== undefined;
  const toggle = useCallback(
    (keys: readonly K[]) => {
      const next = toggleKeys(hiddenKeys, keys);
      onChange?.(next);
      if (!isControlled) setInternal(next);
    },
    [hiddenKeys, onChange, isControlled],
  );
  return [hiddenKeys, toggle];
}
