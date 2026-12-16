import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  RefObject,
} from 'react';
import {
  ARROW_PAN,
  DRAG_THRESHOLD,
  INITIAL_VIEW,
  ZOOM_CLICK,
  ZOOM_MIN,
  ZOOM_STEP,
} from './image-viewer.constants';
import type { Point } from './image-viewer.types';
import { fromCenter, panView, zoomView } from './image-viewer.utils';

/** Ampliação por clique, roda e teclado, com arraste da imagem ampliada. */
export function useImageZoom(stageRef: RefObject<HTMLElement | null>, active: boolean) {
  const [view, setView] = useState(INITIAL_VIEW);
  const [dragging, setDragging] = useState(false);
  const dragFrom = useRef<Point | null>(null);
  const dragged = useRef(0);

  const reset = useCallback(() => {
    setView(INITIAL_VIEW);
  }, []);

  // O React registra a roda como passiva, e só um ouvinte próprio impede a rolagem da página.
  useEffect(() => {
    const stage = stageRef.current;
    if (!active || !stage) return undefined;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const at = fromCenter(stage, event.clientX, event.clientY);
      const factor = event.deltaY < 0 ? ZOOM_STEP : 1 / ZOOM_STEP;
      setView((current) => zoomView(current, current.zoom * factor, at));
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
    };
  }, [active, stageRef]);

  /** Trata a tecla e diz se ela era do zoom. */
  function handleZoomKey(event: ReactKeyboardEvent): boolean {
    const arrow = ARROW_PAN[event.key];
    if (event.key === '+' || event.key === '=') setView((v) => zoomView(v, v.zoom * ZOOM_STEP));
    else if (event.key === '-') setView((v) => zoomView(v, v.zoom / ZOOM_STEP));
    else if (event.key === '0') reset();
    else if (arrow && view.zoom > ZOOM_MIN) setView((v) => panView(v, arrow));
    else return false;
    return true;
  }

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    dragged.current = 0;
    if (view.zoom <= ZOOM_MIN) return;
    dragFrom.current = { x: event.clientX, y: event.clientY };
    setDragging(true);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    const from = dragFrom.current;
    if (!from) return;
    const delta = { x: event.clientX - from.x, y: event.clientY - from.y };
    dragged.current += Math.abs(delta.x) + Math.abs(delta.y);
    setView((current) => panView(current, delta));
    dragFrom.current = { x: event.clientX, y: event.clientY };
  }

  function endDrag() {
    dragFrom.current = null;
    setDragging(false);
  }

  const wasDragged = () => dragged.current > DRAG_THRESHOLD;

  function onImageClick(event: ReactMouseEvent<HTMLElement>) {
    event.stopPropagation();
    const stage = stageRef.current;
    if (!stage || wasDragged()) return;
    const at = fromCenter(stage, event.clientX, event.clientY);
    setView((v) => zoomView(v, v.zoom === ZOOM_MIN ? ZOOM_CLICK : ZOOM_MIN, at));
  }

  const dragHandlers = {
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onPointerLeave: endDrag,
  };
  return { view, dragging, reset, handleZoomKey, wasDragged, onImageClick, dragHandlers };
}
