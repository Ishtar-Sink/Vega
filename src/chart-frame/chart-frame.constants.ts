import type { ChartFrameContextValue } from '../chart-core/chart-core.types';

// Valor estável, para o Provider não renderizar os gráficos de novo a cada render do quadro.
export const FRAME_CONTEXT_VALUE: ChartFrameContextValue = { inFrame: true };
