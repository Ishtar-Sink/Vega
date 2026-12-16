import { readFileSync } from 'node:fs';
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NumberField } from './number-field';
import { axe } from 'vitest-axe';

const css = readFileSync('src/number-field/number-field.module.css', 'utf8');

afterEach(cleanup);

const LABEL = 'Tempo de espera';

describe('NumberField', () => {
  it('liga o rótulo ao campo numérico', () => {
    render(<NumberField label={LABEL} value={1} min={0} max={3600} onChange={() => undefined} />);
    const field = screen.getByRole('spinbutton', { name: LABEL });
    expect(field.getAttribute('min')).toBe('0');
    expect(field.getAttribute('max')).toBe('3600');
  });

  it('mostra o valor e o vazio com null', () => {
    const { unmount } = render(
      <NumberField label={LABEL} value={120} onChange={() => undefined} />,
    );
    expect(screen.getByRole<HTMLInputElement>('spinbutton').value).toBe('120');
    unmount();
    render(<NumberField label={LABEL} value={null} onChange={() => undefined} />);
    expect(screen.getByRole<HTMLInputElement>('spinbutton').value).toBe('');
  });

  it('mostra a unidade e a liga ao campo', () => {
    render(<NumberField label={LABEL} value={1} unit="s" onChange={() => undefined} />);
    const unit = screen.getByText('s');
    const describedBy = screen.getByRole('spinbutton').getAttribute('aria-describedby') ?? '';
    expect(describedBy.split(' ')).toContain(unit.id);
  });

  it('chama onChange com o número digitado', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NumberField label={LABEL} value={null} onChange={onChange} />);
    await user.type(screen.getByRole('spinbutton'), '3');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(3);
  });

  it('aceita número fora da faixa para o erro aparecer', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NumberField label={LABEL} value={null} min={0} max={5} onChange={onChange} />);
    await user.type(screen.getByRole('spinbutton'), '9');
    expect(onChange).toHaveBeenLastCalledWith(9);
  });

  it('chama onChange com null no campo vazio', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NumberField label={LABEL} value={1} onChange={onChange} />);
    await user.clear(screen.getByRole('spinbutton'));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
  });

  it('chama onChange com null em texto que não é número', () => {
    const onChange = vi.fn();
    render(<NumberField label={LABEL} value={1} onChange={onChange} />);
    fireEvent.input(screen.getByRole('spinbutton'), { target: { value: 'abc' } });
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('liga a ajuda por aria-describedby', () => {
    render(<NumberField label={LABEL} value={1} help="0 sem limite." onChange={() => undefined} />);
    const id = screen.getByRole('spinbutton').getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(id)?.textContent).toBe('0 sem limite.');
  });

  it('mostra o erro com role alert e marca o campo inválido', () => {
    const error = 'Use um valor de 0 a 3600 segundos.';
    const { unmount } = render(
      <NumberField label={LABEL} value={-1} error={error} onChange={() => undefined} />,
    );
    const alert = screen.getByRole('alert');
    expect(alert.textContent).toBe(error);
    const field = screen.getByRole('spinbutton');
    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect((field.getAttribute('aria-describedby') ?? '').split(' ')).toContain(alert.id);
    unmount();
    render(<NumberField label={LABEL} value={1} onChange={() => undefined} />);
    expect(screen.getByRole('spinbutton').hasAttribute('aria-invalid')).toBe(false);
  });

  it('passa className e atributos para a raiz', () => {
    render(
      <NumberField
        label={LABEL}
        value={1}
        onChange={() => undefined}
        className="extra"
        data-testid="campo"
      />,
    );
    const root = screen.getByTestId('campo');
    expect(root.classList.contains('extra')).toBe(true);
    expect(root.contains(screen.getByRole('spinbutton'))).toBe(true);
  });

  describe('passos', () => {
    function Stateful(props: { start: number | null; min?: number; max?: number; step?: number }) {
      const [value, setValue] = useState<number | null>(props.start);
      return (
        <NumberField
          label="Limite"
          value={value}
          min={props.min}
          max={props.max}
          step={props.step}
          onChange={setValue}
        />
      );
    }
    const field = () => screen.getByRole<HTMLInputElement>('spinbutton');

    it('não mostra os botões de passo sem step', () => {
      render(<Stateful start={1} />);
      expect(screen.queryByRole('button', { name: 'Aumentar Limite' })).toBeNull();
      expect(screen.queryByRole('button', { name: 'Diminuir Limite' })).toBeNull();
    });

    it('o passo aumenta e diminui a partir do valor digitado', async () => {
      const user = userEvent.setup();
      render(<Stateful start={1} step={1} />);
      await user.clear(field());
      await user.type(field(), '7');
      await user.click(screen.getByRole('button', { name: 'Aumentar Limite' }));
      expect(field().value).toBe('8');
      await user.click(screen.getByRole('button', { name: 'Diminuir Limite' }));
      expect(field().value).toBe('7');
    });

    it('o teclado digita o valor e aciona os botões de passo', async () => {
      const user = userEvent.setup();
      render(<Stateful start={null} step={1} />);
      await user.tab();
      expect(document.activeElement).toBe(field());
      await user.keyboard('7');
      await user.tab();
      await user.tab();
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Aumentar Limite' }));
      await user.keyboard('{Enter}');
      expect(field().value).toBe('8');
      await user.tab({ shift: true });
      await user.keyboard(' ');
      expect(field().value).toBe('7');
    });

    it('labels troca o nome dos botões de passo', () => {
      render(
        <NumberField
          label="Limit"
          value={1}
          step={1}
          onChange={() => undefined}
          labels={{ increase: (label) => `Increase ${label}` }}
        />,
      );
      expect(screen.getByRole('button', { name: 'Increase Limit' })).toBeTruthy();
      expect(screen.getByRole('button', { name: 'Diminuir Limit' })).toBeTruthy();
    });

    it('o passo respeita min e max', () => {
      const { unmount } = render(<Stateful start={0} min={0} step={1} />);
      expect(
        screen.getByRole<HTMLButtonElement>('button', { name: 'Diminuir Limite' }).disabled,
      ).toBe(true);
      unmount();
      render(<Stateful start={3} max={3} step={1} />);
      expect(
        screen.getByRole<HTMLButtonElement>('button', { name: 'Aumentar Limite' }).disabled,
      ).toBe(true);
    });

    it('o passo a partir do campo vazio começa em min ou em 0', () => {
      const { unmount } = render(<Stateful start={null} min={5} step={1} />);
      fireEvent.click(screen.getByRole('button', { name: 'Aumentar Limite' }));
      expect(field().value).toBe('6');
      unmount();
      render(<Stateful start={null} step={2} />);
      fireEvent.click(screen.getByRole('button', { name: 'Aumentar Limite' }));
      expect(field().value).toBe('2');
    });
  });

  it('o peso da fonte vem do token', () => {
    expect(css).toContain('font-weight: var(--font-weight-semibold)');
  });

  it('não tem violação de acessibilidade', async () => {
    const { container } = render(
      <main>
        <NumberField
          label={LABEL}
          value={1}
          min={0}
          max={3600}
          unit="s"
          step={1}
          onChange={() => undefined}
        />
      </main>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
