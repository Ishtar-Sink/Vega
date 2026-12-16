import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { CloseIcon } from '../icons/interface-icons';
import { CLOSE_FALLBACK_MS, DEFAULT_IMAGE_VIEWER_LABELS, ZOOM_MIN } from './image-viewer.constants';
import styles from './image-viewer.module.css';
import type { ImageViewerProps, Origin } from './image-viewer.types';
import { measureOrigin, reducedMotion } from './image-viewer.utils';
import { useImageZoom } from './use-image-zoom';

export type { ImageViewerLabels, ImageViewerProps } from './image-viewer.types';

function originStyle(origin: Origin | null): CSSProperties | undefined {
  if (!origin) return undefined;
  return {
    '--from-x': `${String(origin.x)}px`,
    '--from-y': `${String(origin.y)}px`,
    '--from-scale': origin.scale,
  } as CSSProperties;
}

/** Miniatura que abre a imagem em tela cheia, com zoom por clique, roda e teclado. */
export function ImageViewer({ src, alt, labels, className, ref, ...rest }: ImageViewerProps) {
  const texts = { ...DEFAULT_IMAGE_VIEWER_LABELS, ...labels };
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const { view, dragging, reset, handleZoomKey, wasDragged, onImageClick, dragHandlers } =
    useImageZoom(stageRef, open);
  useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement);

  // A medida vem depois do `showModal()`: fechado, o diálogo não tem tamanho e a imagem não cresce.
  useLayoutEffect(() => {
    if (!open) return undefined;
    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    dialog?.showModal();
    closeRef.current?.focus();

    if (!reducedMotion()) setOrigin(measureOrigin(trigger, frameRef.current));
    return () => {
      dialog?.close();
      trigger?.focus();
    };
  }, [open]);

  const finish = useCallback(() => {
    setOpen(false);
    setOrigin(null);
    setPhase('in');
    reset();
  }, [reset, setOpen, setOrigin, setPhase]);

  useEffect(() => {
    if (phase !== 'out') return undefined;
    const timer = window.setTimeout(finish, CLOSE_FALLBACK_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, finish]);

  /** Com animação, o diálogo só sai do documento quando o quadro termina de voltar à miniatura. */
  function close() {
    if (phase === 'out') return;
    const target = reducedMotion() ? null : measureOrigin(triggerRef.current, frameRef.current);
    if (!target) {
      finish();
      return;
    }
    setOrigin(target);
    setPhase('out');
    reset();
  }

  function onKeyDown(event: ReactKeyboardEvent) {
    if (event.key === 'Escape') close();
    else if (!handleZoomKey(event)) return;
    event.preventDefault();
    event.stopPropagation();
  }

  const animation = origin ? phase : undefined;
  return (
    <>
      <button
        {...rest}
        ref={triggerRef}
        type="button"
        aria-label={texts.enlarge(alt)}
        className={[styles.trigger, className].filter(Boolean).join(' ')}
        onClick={() => {
          setOpen(true);
        }}
      >
        <img src={src} alt={alt} className={styles.thumb} />
      </button>
      {open ? (
        <dialog
          ref={dialogRef}
          aria-label={alt}
          data-theme="dark"
          data-phase={animation}
          className={styles.dialog}
          onKeyDown={onKeyDown}
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
        >
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- o teclado fecha pelo Esc e pelo botão, e amplia pelas teclas do diálogo */}
          <div
            ref={stageRef}
            className={[styles.stage, dragging ? styles.dragging : null].filter(Boolean).join(' ')}
            onClick={(event) => {
              if (event.target === event.currentTarget && !wasDragged()) close();
            }}
            {...dragHandlers}
          >
            <div
              ref={frameRef}
              className={styles.frame}
              data-phase={animation}
              style={originStyle(origin)}
              onAnimationEnd={(event) => {
                if (phase === 'out' && event.target === event.currentTarget) finish();
              }}
            >
              {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- o clique é atalho do mouse; o teclado amplia com + e - */}
              <img
                src={src}
                alt={alt}
                draggable={false}
                data-zoomed={view.zoom > ZOOM_MIN ? '' : undefined}
                className={styles.image}
                style={{
                  transform: `translate(${String(view.offset.x)}px, ${String(view.offset.y)}px) scale(${String(view.zoom)})`,
                }}
                onClick={onImageClick}
              />
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label={texts.close}
            className={styles.close}
            onClick={close}
          >
            <CloseIcon />
          </button>
          <output aria-live="polite" className={styles.visuallyHidden}>
            {Math.round(view.zoom * 100)}%
          </output>
        </dialog>
      ) : null}
    </>
  );
}
