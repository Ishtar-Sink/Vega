import type { ImageViewerLabels, Point, ZoomView } from './image-viewer.types';

export const DEFAULT_IMAGE_VIEWER_LABELS: ImageViewerLabels = {
  enlarge: (alt) => `Ampliar ${alt}`,
  close: 'Fechar',
};

export const ZOOM_MIN = 1;
export const ZOOM_MAX = 8;
export const ZOOM_STEP = 1.25;
export const ZOOM_CLICK = 2;
/** Soma do movimento, em pixels, a partir da qual o gesto é arraste e não clique. */
export const DRAG_THRESHOLD = 3;
/** Fecha mesmo que o navegador não avise o fim da animação. */
export const CLOSE_FALLBACK_MS = 600;

export const CENTER: Point = { x: 0, y: 0 };
export const INITIAL_VIEW: ZoomView = { zoom: ZOOM_MIN, offset: CENTER };

const PAN_STEP = 40;

export const ARROW_PAN: Partial<Record<string, Point>> = {
  ArrowLeft: { x: PAN_STEP, y: 0 },
  ArrowRight: { x: -PAN_STEP, y: 0 },
  ArrowUp: { x: 0, y: PAN_STEP },
  ArrowDown: { x: 0, y: -PAN_STEP },
};
