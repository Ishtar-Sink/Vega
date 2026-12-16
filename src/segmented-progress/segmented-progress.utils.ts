import type { ProgressSegment } from './segmented-progress.types';

export function describeSegment(segment: ProgressSegment): string {
  return `${segment.label}: ${String(segment.value)}`;
}

/** Texto equivalente da barra, com o nome dela e o valor de cada segmento. */
export function describeSegments(label: string, segments: readonly ProgressSegment[]): string {
  return `${label}. ${segments.map(describeSegment).join(', ')}`;
}
