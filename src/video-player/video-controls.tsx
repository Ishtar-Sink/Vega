import type { ReactNode } from 'react';
import styles from './video-player.module.css';
import type { VideoPlayerLabels } from './video-player.types';
import { formatSpeed, formatTime } from './video-player.utils';

interface VideoControlsProps {
  texts: VideoPlayerLabels;
  locale: string;
  playing: boolean;
  current: number;
  duration: number;
  speed: number;
  fullscreen: boolean;
  onToggle: () => void;
  onStepFrame: (direction: 1 | -1) => void;
  onSeek: (value: string) => void;
  onCycleSpeed: () => void;
  onToggleFullscreen: () => void;
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className={styles.icon}>
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

/** Barra de controles do player. */
export function VideoControls({
  texts,
  locale,
  playing,
  current,
  duration,
  speed,
  fullscreen,
  onToggle,
  onStepFrame,
  onSeek,
  onCycleSpeed,
  onToggleFullscreen,
}: VideoControlsProps) {
  return (
    <div data-theme="dark" className={styles.controls}>
      <button
        type="button"
        aria-label={playing ? texts.pause : texts.play}
        className={styles.action}
        onClick={onToggle}
      >
        <Icon>{playing ? <path d="M5 3v10M11 3v10" /> : <path d="M5 3l8 5-8 5z" />}</Icon>
      </button>
      <button
        type="button"
        aria-label={texts.previousFrame}
        className={styles.action}
        onClick={() => {
          onStepFrame(-1);
        }}
      >
        <Icon>
          <path d="M10 3L5 8l5 5" />
        </Icon>
      </button>
      <button
        type="button"
        aria-label={texts.nextFrame}
        className={styles.action}
        onClick={() => {
          onStepFrame(1);
        }}
      >
        <Icon>
          <path d="M6 3l5 5-5 5" />
        </Icon>
      </button>
      <input
        type="range"
        aria-label={texts.progress}
        className={styles.range}
        min={0}
        max={duration || 0}
        step="any"
        value={current}
        aria-valuetext={`${formatTime(current)} ${texts.of} ${formatTime(duration)}`}
        onInput={(event) => {
          onSeek(event.currentTarget.value);
        }}
      />
      <span className={styles.time}>
        {formatTime(current)} / {formatTime(duration)}
      </span>
      <button
        type="button"
        aria-label={`${texts.speed} ${formatSpeed(speed, locale)}`}
        className={[styles.action, styles.speed].join(' ')}
        onClick={onCycleSpeed}
      >
        {formatSpeed(speed, locale)}
      </button>
      <button
        type="button"
        aria-label={fullscreen ? texts.exitFullscreen : texts.fullscreen}
        className={styles.action}
        onClick={onToggleFullscreen}
      >
        <Icon>
          {fullscreen ? (
            <path d="M6 2.5V6H2.5M10 2.5V6h3.5M6 13.5V10H2.5M10 13.5V10h3.5" />
          ) : (
            <path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" />
          )}
        </Icon>
      </button>
    </div>
  );
}
