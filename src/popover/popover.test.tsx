import { createRef, useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Popover } from './popover';
import type { PopoverProps } from './popover.types';
import { shiftIntoView } from './popover.utils';

type HarnessProps = Partial<PopoverProps> & { onParentKey?: () => void; withAnchor?: boolean };

function Harness({
  onParentKey,
  withAnchor = true,
  onClose = () => undefined,
  ...props
}: HarnessProps) {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  return (
    <div>
      <button type="button" ref={setAnchor}>
        Âncora
      </button>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions -- só escuta o que sobe da caixa */}
      <div onKeyDown={onParentKey}>
        <Popover
          open
          label="Detalhes"
          onClose={onClose}
          anchor={withAnchor ? anchor : null}
          {...props}
        >
          <button type="button">Primeiro</button>
          <button type="button">Segundo</button>
        </Popover>
      </div>
    </div>
  );
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Popover', () => {
  it('não renderiza fechado', () => {
    render(<Popover open={false} label="Detalhes" onClose={() => undefined} />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('abre como diálogo não modal com o nome acessível', () => {
    render(<Popover open label="Detalhes" onClose={() => undefined} />);
    const dialog = screen.getByRole('dialog', { name: 'Detalhes' });
    expect(dialog.getAttribute('aria-modal')).toBe('false');
  });

  it('com âncora, vai para o body', () => {
    render(<Harness />);
    expect(document.body.querySelector('[role=dialog]')?.parentElement).toBe(document.body);
  });

  it('sem âncora, fica no lugar', () => {
    const { container } = render(<Harness withAnchor={false} />);
    expect(container.contains(screen.getByRole('dialog'))).toBe(true);
  });

  it('Esc com o foco na caixa fecha e não sobe', async () => {
    const onClose = vi.fn();
    const onParentKey = vi.fn();
    const user = userEvent.setup();
    render(<Harness onClose={onClose} onParentKey={onParentKey} />);
    screen.getByRole('button', { name: 'Primeiro' }).focus();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onParentKey).toHaveBeenCalledTimes(0);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Âncora' }));
  });

  it('Esc com o foco na âncora fecha e o foco fica nela', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<Harness onClose={onClose} />);
    const anchor = screen.getByRole('button', { name: 'Âncora' });
    anchor.focus();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(anchor);
  });

  it('clique fora fecha, clique dentro e na âncora não', () => {
    const onClose = vi.fn();
    render(<Harness onClose={onClose} />);
    fireEvent.mouseDown(document.body);
    expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.mouseDown(screen.getByRole('button', { name: 'Primeiro' }));
    fireEvent.mouseDown(screen.getByRole('button', { name: 'Âncora' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closeOnOutside falso ignora o clique fora', () => {
    const onClose = vi.fn();
    render(<Harness onClose={onClose} closeOnOutside={false} />);
    fireEvent.mouseDown(document.body);
    expect(onClose).toHaveBeenCalledTimes(0);
  });

  it('rolagem só fecha com closeOnScroll', () => {
    const withScroll = vi.fn();
    const { unmount } = render(<Harness onClose={withScroll} closeOnScroll />);
    fireEvent.scroll(window);
    expect(withScroll).toHaveBeenCalledTimes(1);
    unmount();
    const withoutScroll = vi.fn();
    render(<Harness onClose={withoutScroll} />);
    fireEvent.scroll(window);
    expect(withoutScroll).toHaveBeenCalledTimes(0);
  });

  it('não some sozinha', () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Harness onClose={onClose} />);
    vi.advanceTimersByTime(60000);
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(onClose).toHaveBeenCalledTimes(0);
  });

  it('aceita o ponteiro por cima', async () => {
    const onMouseEnter = vi.fn();
    const user = userEvent.setup();
    render(<Harness onMouseEnter={onMouseEnter} />);
    await user.hover(screen.getByRole('dialog'));
    expect(onMouseEnter).toHaveBeenCalled();
    expect(screen.getByRole('dialog')).toBeTruthy();
  });

  it('Tab percorre os botões da caixa', async () => {
    const user = userEvent.setup();
    render(
      <Popover open label="Detalhes" onClose={() => undefined}>
        <button type="button">Primeiro</button>
        <button type="button">Segundo</button>
      </Popover>,
    );
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Primeiro' }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Segundo' }));
  });

  it('repassa className, atributos e ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Popover
        open
        label="Detalhes"
        onClose={() => undefined}
        className="extra"
        data-testid="caixa"
        ref={ref}
      />,
    );
    const dialog = screen.getByTestId('caixa');
    expect(dialog.className).toContain('extra');
    expect(ref.current).toBe(dialog);
  });

  it('o ref segue a caixa quando a âncora chega depois e some ao fechar', () => {
    const ref = createRef<HTMLDivElement>();
    const props = { label: 'Detalhes', onClose: () => undefined, ref };
    const { rerender } = render(<Popover open {...props} />);
    rerender(<Popover open {...props} anchor={document.body} />);
    expect(ref.current).toBe(screen.getByRole('dialog'));
    rerender(<Popover open={false} {...props} />);
    expect(ref.current).toBeNull();
  });

  it('não tem violações de axe', async () => {
    const { container } = render(
      <Popover open label="Detalhes" onClose={() => undefined}>
        <button type="button">Fechar</button>
      </Popover>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('dentro de um dialog', () => {
    function InDialog({ onClose, onDialogKey }: { onClose: () => void; onDialogKey: () => void }) {
      const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
      return (
        <dialog open aria-label="Diálogo" onKeyDown={onDialogKey}>
          <button type="button" ref={setAnchor}>
            Âncora
          </button>
          <Popover open anchor={anchor} label="Caixa" onClose={onClose}>
            <button type="button">Dentro</button>
          </Popover>
        </dialog>
      );
    }

    it('a caixa fica no dialog da âncora, que cobre e bloqueia o resto da página', () => {
      render(<InDialog onClose={vi.fn()} onDialogKey={vi.fn()} />);
      const box = screen.getByRole('dialog', { name: 'Caixa' });
      expect(box.parentElement).toBe(screen.getByRole('dialog', { name: 'Diálogo' }));
    });

    it('o Esc na âncora fecha só a caixa', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      const onDialogKey = vi.fn();
      render(<InDialog onClose={onClose} onDialogKey={onDialogKey} />);
      screen.getByRole('button', { name: 'Âncora' }).focus();
      await user.keyboard('{Escape}');
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onDialogKey).not.toHaveBeenCalled();
    });
  });

  it('shiftIntoView puxa para dentro da janela o que passa de um dos lados', () => {
    const shiftOf = (left: number, width: number) => {
      const node = document.createElement('div');
      node.getBoundingClientRect = () => ({ left, right: left + width, width }) as DOMRect;
      shiftIntoView(node);
      return node.style.getPropertyValue('--shift-x');
    };
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(400);
    expect(shiftOf(100, 100)).toBe('0px');
    expect(shiftOf(-60, 200)).toBe('68px');
    expect(shiftOf(300, 200)).toBe('-108px');
    vi.restoreAllMocks();
  });
});
