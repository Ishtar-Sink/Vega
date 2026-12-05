import { render } from '@testing-library/react';
import { ChartFrameContext, useChartFrameWarning } from './chart-frame-context';

function Probe({ count }: { count: number }) {
  useChartFrameWarning('BarChart', count);
  return null;
}

describe('useChartFrameWarning', () => {
  it('warns outside a ChartFrame with two or more series', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(<Probe count={2} />);
    expect(warn).toHaveBeenCalledWith(
      'BarChart: com duas ou mais séries, use o gráfico dentro de um ChartFrame, que mostra a legenda e a tabela.',
    );
    warn.mockRestore();
  });

  it('does not warn with a single series', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(<Probe count={1} />);
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('does not warn inside a ChartFrame', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <ChartFrameContext value={{ inFrame: true }}>
        <Probe count={3} />
      </ChartFrameContext>,
    );
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('does not warn in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(<Probe count={2} />);
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
    vi.unstubAllEnvs();
  });
});
