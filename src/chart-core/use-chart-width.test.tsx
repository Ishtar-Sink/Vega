import { render, screen } from '@testing-library/react';
import { mockResizeObserver, restoreResizeObserver } from '../test/chart';
import { useChartWidth } from './use-chart-width';

function Probe() {
  const { ref, width } = useChartWidth<HTMLDivElement>();
  return (
    <div ref={ref} data-testid="box">
      {width > 0 ? <svg data-testid="chart" width={width} /> : null}
    </div>
  );
}

afterEach(() => {
  restoreResizeObserver();
});

describe('useChartWidth', () => {
  it('measures the container width', () => {
    mockResizeObserver(480);
    render(<Probe />);
    expect(screen.getByTestId('chart')).toHaveAttribute('width', '480');
  });

  it('redraws when the width changes', () => {
    const observer = mockResizeObserver(480);
    render(<Probe />);
    observer.resize(320);
    expect(screen.getByTestId('chart')).toHaveAttribute('width', '320');
  });

  it('rounds the width down', () => {
    const observer = mockResizeObserver(480);
    render(<Probe />);
    observer.resize(320.7);
    expect(screen.getByTestId('chart')).toHaveAttribute('width', '320');
  });

  it('draws nothing while the width is zero', () => {
    const observer = mockResizeObserver(0);
    render(<Probe />);
    expect(screen.queryByTestId('chart')).toBeNull();
    observer.resize(200);
    expect(screen.getByTestId('chart')).toHaveAttribute('width', '200');
  });

  // Regressão: num print headless, a captura saía antes do primeiro aviso do observador e o gráfico
  // ficava vazio; a largura agora é lida assim que o contêiner é ligado ao hook.
  it('draws at once with the width read when the container is attached', () => {
    class SilentResizeObserver implements ResizeObserver {
      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    }
    vi.stubGlobal('ResizeObserver', SilentResizeObserver);
    const rect = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({ width: 360.4 } as DOMRect);
    render(<Probe />);
    expect(screen.getByTestId('chart')).toHaveAttribute('width', '360');
    rect.mockRestore();
    vi.unstubAllGlobals();
  });

  it('stops observing on unmount', () => {
    mockResizeObserver(480);
    const disconnect = vi.spyOn(globalThis.ResizeObserver.prototype, 'disconnect');
    const { unmount } = render(<Probe />);
    unmount();
    expect(disconnect).toHaveBeenCalled();
  });
});
