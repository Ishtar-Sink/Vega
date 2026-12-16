import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { ImageViewer } from './image-viewer';
import { axe } from 'vitest-axe';

const css = readFileSync('src/image-viewer/image-viewer.module.css', 'utf8');

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute('open');
  };
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const THUMB = 'Ampliar Foto da Aurora';

function openViewer() {
  render(<ImageViewer src="/x/aurora.png" alt="Foto da Aurora" />);
  fireEvent.click(screen.getByRole('button', { name: THUMB }));
  return screen.getByRole('dialog', { name: 'Foto da Aurora' });
}
const zoomText = () => screen.getByRole('status').textContent;
const image = (dialog: HTMLElement) => dialog.querySelector('img') as HTMLImageElement;
const frameOf = (dialog: HTMLElement) => image(dialog).parentElement as HTMLElement;
const stageOf = (dialog: HTMLElement) => frameOf(dialog).parentElement as HTMLElement;
const transformOf = (dialog: HTMLElement) => image(dialog).style.transform;

describe('ImageViewer', () => {
  it('mostra a miniatura com o nome acessível de ampliar', () => {
    render(<ImageViewer src="/x/aurora.png" alt="Foto da Aurora" />);
    const button = screen.getByRole('button', { name: THUMB });
    expect(button.contains(screen.getByAltText('Foto da Aurora'))).toBe(true);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('abre só a imagem, sem barra de ferramentas', () => {
    const dialog = openViewer();
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(dialog.getAttribute('data-theme')).toBe('dark');
    expect(image(dialog).getAttribute('src')).toBe('/x/aurora.png');
    expect(zoomText()).toBe('100%');
    const buttons = Array.from(dialog.querySelectorAll('button'));
    expect(buttons.map((button) => button.getAttribute('aria-label'))).toEqual(['Fechar']);
  });

  it('dá zoom no ponto clicado e volta ao tamanho original no segundo clique', () => {
    const dialog = openViewer();
    expect(image(dialog).hasAttribute('data-zoomed')).toBe(false);
    fireEvent.click(image(dialog), { clientX: 10, clientY: 20 });
    expect(zoomText()).toBe('200%');
    expect(image(dialog).hasAttribute('data-zoomed')).toBe(true);
    expect(transformOf(dialog)).toBe('translate(-10px, -20px) scale(2)');
    fireEvent.click(image(dialog));
    expect(zoomText()).toBe('100%');
    expect(image(dialog).hasAttribute('data-zoomed')).toBe(false);
    expect(transformOf(dialog)).toBe('translate(0px, 0px) scale(1)');
  });

  it('aumenta, diminui e ajusta o zoom pelo teclado, dentro dos limites', () => {
    const dialog = openViewer();
    fireEvent.keyDown(dialog, { key: '+' });
    expect(zoomText()).toBe('125%');
    fireEvent.keyDown(dialog, { key: '-' });
    expect(zoomText()).toBe('100%');
    fireEvent.keyDown(dialog, { key: '-' });
    expect(zoomText()).toBe('100%');
    fireEvent.keyDown(dialog, { key: '+' });
    fireEvent.keyDown(dialog, { key: '+' });
    fireEvent.keyDown(dialog, { key: '0' });
    expect(zoomText()).toBe('100%');
    for (let i = 0; i < 12; i += 1) fireEvent.keyDown(dialog, { key: '+' });
    expect(zoomText()).toBe('800%');
  });

  it('arrasta a imagem ampliada e não confunde o arraste com clique', () => {
    const dialog = openViewer();
    const stage = stageOf(dialog);
    fireEvent.pointerDown(stage, { clientX: 10, clientY: 10, pointerId: 1 });
    fireEvent.pointerMove(stage, { clientX: 40, clientY: 30, pointerId: 1 });
    fireEvent.pointerUp(stage, { pointerId: 1 });
    expect(transformOf(dialog)).toContain('translate(0px, 0px)');
    fireEvent.click(image(dialog));
    expect(zoomText()).toBe('200%');
    fireEvent.pointerDown(stage, { clientX: 10, clientY: 10, pointerId: 1 });
    fireEvent.pointerMove(stage, { clientX: 40, clientY: 30, pointerId: 1 });
    fireEvent.pointerUp(stage, { pointerId: 1 });
    expect(transformOf(dialog)).toContain('translate(30px, 20px)');
    fireEvent.click(stage);
    fireEvent.click(image(dialog));
    expect(zoomText()).toBe('200%');
    expect(screen.getByRole('dialog')).toBeTruthy();
  });

  it('move a imagem ampliada com as setas', () => {
    const dialog = openViewer();
    fireEvent.click(image(dialog));
    const notCancelled = fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    expect(transformOf(dialog)).toContain('translate(-40px, 0px)');
    expect(notCancelled).toBe(false);
  });

  it('fecha com um clique no fundo fora da imagem', () => {
    const dialog = openViewer();
    fireEvent.click(image(dialog));
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.click(image(dialog));
    fireEvent.click(stageOf(dialog));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('fecha com Esc e devolve o foco à miniatura', () => {
    const dialog = openViewer();
    fireEvent.click(image(dialog));
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: THUMB }));
    fireEvent.click(screen.getByRole('button', { name: THUMB }));
    expect(zoomText()).toBe('100%');
  });

  it('fecha pelo botão Fechar', () => {
    openViewer();
    fireEvent.click(screen.getByRole('button', { name: 'Fechar' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('abre com Enter, dá zoom com + e - e fecha com Esc', async () => {
    const user = userEvent.setup();
    render(<ImageViewer src="/x/aurora.png" alt="Foto da Aurora" />);
    const thumb = screen.getByRole('button', { name: THUMB });
    await user.tab();
    expect(document.activeElement).toBe(thumb);
    await user.keyboard('{Enter}');
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Fechar' }));
    await user.keyboard('++');
    expect(zoomText()).toBe('156%');
    await user.keyboard('-');
    expect(zoomText()).toBe('125%');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(thumb);
  });

  it('a roda dá zoom sem rolar a página', () => {
    const dialog = openViewer();
    const notCancelled = fireEvent.wheel(stageOf(dialog), { deltaY: -1 });
    expect(zoomText()).toBe('125%');
    expect(notCancelled).toBe(false);
    fireEvent.wheel(stageOf(dialog), { deltaY: 1 });
    expect(zoomText()).toBe('100%');
  });

  it('labels troca os nomes e o ref recebe a miniatura', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <ImageViewer
        src="/x/aurora.png"
        alt="Aurora"
        ref={ref}
        className="extra"
        labels={{ enlarge: (alt) => `Enlarge ${alt}`, close: 'Close' }}
      />,
    );
    const thumb = screen.getByRole('button', { name: 'Enlarge Aurora' });
    expect(ref.current).toBe(thumb);
    expect(thumb.className).toContain('extra');
    fireEvent.click(thumb);
    expect(screen.getByRole('button', { name: 'Close' })).toBeTruthy();
  });

  describe('animação', () => {
    function animate(reduced = false) {
      vi.stubGlobal('matchMedia', () => ({ matches: reduced }));
      vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function rect(
        this: Element,
      ) {
        const thumb =
          this.tagName === 'BUTTON' && this.getAttribute('aria-label')?.startsWith('Ampliar');
        return (
          thumb
            ? { left: 0, top: 0, width: 100, height: 50 }
            : { left: 200, top: 100, width: 400, height: 200 }
        ) as DOMRect;
      });
    }

    it('mede a miniatura com o diálogo já aberto', () => {
      animate();
      const order: string[] = [];
      const rect = vi.spyOn(Element.prototype, 'getBoundingClientRect');
      const measure = rect.getMockImplementation();
      rect.mockImplementation(function record(this: Element) {
        order.push('medida');
        return measure?.call(this) as DOMRect;
      });
      vi.spyOn(HTMLDialogElement.prototype, 'showModal').mockImplementation(function open(
        this: HTMLDialogElement,
      ) {
        order.push('abertura');
        this.setAttribute('open', '');
      });
      openViewer();
      expect(order).toEqual(['abertura', 'medida', 'medida']);
    });

    it('abre crescendo a partir da miniatura', () => {
      animate();
      const dialog = openViewer();
      const frame = frameOf(dialog);
      expect(frame.getAttribute('data-phase')).toBe('in');
      expect(frame.style.getPropertyValue('--from-scale')).toBe('0.25');
      expect(frame.style.getPropertyValue('--from-x')).toBe('-350px');
      expect(frame.style.getPropertyValue('--from-y')).toBe('-175px');
    });

    it('espera a animação terminar antes de fechar', () => {
      animate();
      const dialog = openViewer();
      fireEvent.keyDown(dialog, { key: 'Escape' });
      expect(screen.getByRole('dialog')).toBeTruthy();
      expect(frameOf(dialog).getAttribute('data-phase')).toBe('out');
      expect(document.activeElement).not.toBe(screen.getByRole('button', { name: THUMB }));
      fireEvent(frameOf(dialog), new Event('webkitAnimationEnd', { bubbles: true }));
      expect(screen.queryByRole('dialog')).toBeNull();
      expect(document.activeElement).toBe(screen.getByRole('button', { name: THUMB }));
    });

    it('não anima com prefers-reduced-motion', () => {
      animate(true);
      const dialog = openViewer();
      expect(frameOf(dialog).hasAttribute('data-phase')).toBe(false);
      fireEvent.keyDown(dialog, { key: 'Escape' });
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  it('o botão de fechar usa o anel de foco e o alvo mínimo', () => {
    expect(css).toMatch(
      /\.close:focus-visible\s*\{[^}]*outline: calc\(var\(--space\) \/ 2\) solid var\(--primary\)/,
    );
    expect(css).toMatch(/\.close\s*\{[^}]*min-width:\s*var\(--tap-min\)/);
  });

  it('o diálogo aberto não tem violações de axe', async () => {
    openViewer();
    const results = await axe(document.body, { rules: { region: { enabled: false } } });
    expect(results).toHaveNoViolations();
  });

  it('Esc fecha o diálogo e o foco volta à miniatura', () => {
    render(<ImageViewer src="/x/aurora.png" alt="Foto da Aurora" />);
    const thumb = screen.getByRole('button', { name: THUMB });
    thumb.focus();
    fireEvent.click(thumb);
    fireEvent.keyDown(screen.getByRole('dialog', { name: 'Foto da Aurora' }), {
      key: 'Escape',
    });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(thumb);
  });
});
