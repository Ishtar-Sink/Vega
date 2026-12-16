import { CENTER, INITIAL_VIEW, ZOOM_MAX, ZOOM_MIN } from './image-viewer.constants';
import type { Origin, Point, ZoomView } from './image-viewer.types';

export function reducedMotion(): boolean {
  return (
    typeof window.matchMedia !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function measureOrigin(thumb: Element | null, frame: Element | null): Origin | null {
  const from = thumb?.getBoundingClientRect();
  const to = frame?.getBoundingClientRect();
  if (!from || !to || to.width === 0) return null;
  return {
    x: from.left + from.width / 2 - (to.left + to.width / 2),
    y: from.top + from.height / 2 - (to.top + to.height / 2),
    scale: from.width / to.width,
  };
}

/** Ponto do cursor medido a partir do centro do palco, onde a imagem está centrada. */
export function fromCenter(stage: Element, clientX: number, clientY: number): Point {
  const box = stage.getBoundingClientRect();
  return { x: clientX - (box.left + box.width / 2), y: clientY - (box.top + box.height / 2) };
}

function clampZoom(value: number): number {
  return Math.round(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, value)) * 100) / 100;
}

/** Amplia mantendo parado o ponto `at`; no tamanho original, a imagem volta ao centro. */
export function zoomView(view: ZoomView, target: number, at: Point = CENTER): ZoomView {
  const zoom = clampZoom(target);
  if (zoom === ZOOM_MIN) return INITIAL_VIEW;
  const ratio = zoom / view.zoom;
  return {
    zoom,
    offset: {
      x: at.x - (at.x - view.offset.x) * ratio,
      y: at.y - (at.y - view.offset.y) * ratio,
    },
  };
}

export function panView(view: ZoomView, delta: Point): ZoomView {
  return { ...view, offset: { x: view.offset.x + delta.x, y: view.offset.y + delta.y } };
}
