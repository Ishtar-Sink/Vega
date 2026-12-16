import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { VideoControls } from './video-controls';
import {
  DEFAULT_VIDEO_PLAYER_LABELS,
  DEFAULT_VIDEO_PLAYER_LOCALE,
  FRAME_SECONDS,
} from './video-player.constants';
import styles from './video-player.module.css';
import type { VideoPlayerProps } from './video-player.types';
import { nextSpeed } from './video-player.utils';

export type { VideoPlayerLabels, VideoPlayerProps } from './video-player.types';

/** Player de vídeo com quadro a quadro, velocidade e tela cheia, todo pelo teclado. */
export function VideoPlayer({
  src,
  label,
  labels,
  locale = DEFAULT_VIDEO_PLAYER_LOCALE,
  className,
  ref,
  onKeyDown,
  ...rest
}: VideoPlayerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const sync = () => {
      setFullscreen(document.fullscreenElement === rootRef.current);
    };
    document.addEventListener('fullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
    };
  }, []);

  function readDuration() {
    const value = videoRef.current?.duration ?? 0;
    setDuration(Number.isFinite(value) ? value : 0);
  }

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.pause();
    else void video.play();
  }

  function stepFrame(direction: 1 | -1) {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    const limit = Number.isFinite(video.duration) ? video.duration : 0;
    video.currentTime = Math.min(limit, Math.max(0, video.currentTime + direction * FRAME_SECONDS));
    setCurrent(video.currentTime);
  }

  function seek(value: string) {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Number(value);
    setCurrent(video.currentTime);
  }

  function toggleFullscreen() {
    if (fullscreen) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen();
  }

  function cycleSpeed() {
    const next = nextSpeed(speed);
    setSpeed(next);
    if (videoRef.current) videoRef.current.playbackRate = next;
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT') return;
    if (event.key === ' ' && target.tagName !== 'BUTTON') toggle();
    else if (event.key === 'ArrowLeft') stepFrame(-1);
    else if (event.key === 'ArrowRight') stepFrame(1);
    else return;
    event.preventDefault();
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- o espaço e as setas valem no player inteiro
    <div
      {...rest}
      ref={rootRef}
      role="group"
      aria-label={label}
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- recebe o foco para o espaço e as setas
      tabIndex={0}
      data-playing={playing}
      className={[styles.root, className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
    >
      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- a legenda vem do produto */}
      <video
        ref={videoRef}
        src={src}
        preload="metadata"
        playsInline
        className={styles.video}
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
        }}
        onPause={() => {
          setPlaying(false);
        }}
        onTimeUpdate={() => {
          setCurrent(videoRef.current?.currentTime ?? 0);
        }}
        onLoadedMetadata={readDuration}
        onDurationChange={readDuration}
      />
      <VideoControls
        texts={{ ...DEFAULT_VIDEO_PLAYER_LABELS, ...labels }}
        locale={locale}
        playing={playing}
        current={current}
        duration={duration}
        speed={speed}
        fullscreen={fullscreen}
        onToggle={toggle}
        onStepFrame={stepFrame}
        onSeek={seek}
        onCycleSpeed={cycleSpeed}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}
