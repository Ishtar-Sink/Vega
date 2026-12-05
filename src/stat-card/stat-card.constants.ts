import { TrendingDown, TrendingUp } from 'lucide-react';
import { createIcon } from '../icons/icon';
import { MinusIcon } from '../icons/interface-icons';
import type { TrendDirection } from '../sparkline/sparkline.utils';

// Só o cartão usa estes dois ícones; por isso não entram em `src/icons/index.ts`.
const TrendUpIcon = createIcon(TrendingUp, 'TrendUpIcon');
const TrendDownIcon = createIcon(TrendingDown, 'TrendDownIcon');

export const DELTA_ICONS: Record<TrendDirection, typeof MinusIcon> = {
  increase: TrendUpIcon,
  decrease: TrendDownIcon,
  noChange: MinusIcon,
};
