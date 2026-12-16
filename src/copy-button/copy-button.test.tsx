import { readFileSync } from 'node:fs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CopyButton } from './copy-button';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';

const css = readFileSync('src/copy-button/copy-button.module.css', 'utf8');

function stubClipboard(value: unknown) {
  Object.defineProperty(navigator, 'clipboard', { value, configurable: true });
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('CopyButton', () => {
  it('copia o texto para a área de transferência', () => {
    const writeText = vi.fn(() => Promise.resolve());
    stubClipboard({ writeText });
    const text = 'Aurora\nsegunda linha';
    render(<CopyButton text={text} />);
    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }));
    expect(writeText).toHaveBeenCalledWith(text);
  });

  it('aceita uma função que devolve o texto na hora do clique', () => {
    const writeText = vi.fn(() => Promise.resolve());
    stubClipboard({ writeText });
    render(<CopyButton text={() => 'agora'} />);
    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }));
    expect(writeText).toHaveBeenCalledWith('agora');
  });

  it('troca o ícone por um check e volta depois de 2 s', async () => {
    vi.useFakeTimers();
    stubClipboard({ writeText: vi.fn(() => Promise.resolve()) });
    render(<CopyButton text="x" />);
    const button = screen.getByRole('button', { name: 'Copiar' });
    expect(button.textContent).toBe('');
    expect(button.querySelector('[data-icon="copy"]')).toBeTruthy();
    await act(() => {
      fireEvent.click(button);
      return Promise.resolve();
    });
    expect(button.querySelector('[data-icon="check"]')).toBeTruthy();
    expect(button.querySelector('[data-icon="copy"]')).toBeNull();
    expect(button.textContent).toBe('');
    expect(screen.getByRole('status').textContent).toBe('Copiado');
    await act(() => {
      vi.advanceTimersByTime(2000);
      return Promise.resolve();
    });
    expect(button.querySelector('[data-icon="copy"]')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('');
  });

  it('avisa quando a cópia falha', async () => {
    stubClipboard({ writeText: vi.fn(() => Promise.reject(new Error('negado'))) });
    render(<CopyButton text="x" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }));
    expect((await screen.findByRole('status')).textContent).toBe('Não foi possível copiar');
  });

  it('avisa quando o navegador não oferece a área de transferência', async () => {
    stubClipboard(undefined);
    render(<CopyButton text="x" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }));
    expect((await screen.findByRole('status')).textContent).toBe('Não foi possível copiar');
  });

  it('labels troca os avisos', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    stubClipboard({ writeText });
    render(<CopyButton text="x" labels={{ copied: 'Pronto', failed: 'Sem acesso' }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }));
    expect(await screen.findByText('Pronto')).toBe(screen.getByRole('status'));
    writeText.mockImplementation(() => Promise.reject(new Error('negado')));
    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }));
    expect(await screen.findByText('Sem acesso')).toBe(screen.getByRole('status'));
  });

  it('className e style vão para a raiz e as demais props para o botão', () => {
    const { container } = render(
      <CopyButton text="x" className="extra" style={{ marginTop: '4px' }} disabled />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain('extra');
    expect(root.style.marginTop).toBe('4px');
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('usa o rótulo acessível recebido', () => {
    const writeText = vi.fn(() => Promise.resolve());
    stubClipboard({ writeText });
    render(<CopyButton text="x" label="Copiar saida.txt" />);
    const button = screen.getByRole('button', { name: 'Copiar saida.txt' });
    expect(button.getAttribute('type')).toBe('button');
    fireEvent.click(button);
    expect(writeText).toHaveBeenCalledWith('x');
  });

  it('o peso da fonte vem do token', () => {
    expect(css).toContain('font-weight: var(--font-weight-semibold)');
  });

  it('Tab leva ao botão e Enter copia', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    const user = userEvent.setup();
    stubClipboard({ writeText });
    render(<CopyButton text="x" />);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Copiar' }));
    await user.keyboard('{Enter}');
    expect(writeText).toHaveBeenCalledOnce();
  });

  it('não tem violação de acessibilidade', async () => {
    const { container } = render(
      <main>
        <CopyButton text="x" />
      </main>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
