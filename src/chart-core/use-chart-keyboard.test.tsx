import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useChartKeyboard } from './use-chart-keyboard';

function Grid({ rows = 3, columns = 4 }: { rows?: number; columns?: number }) {
  const { tabIndexOf, onKeyDown } = useChartKeyboard({ rows, columns });
  return (
    <>
      <button type="button">Antes</button>
      <svg role="group" aria-label="Grade">
        {Array.from({ length: rows }, (_, r) =>
          Array.from({ length: columns }, (_, c) => (
            <rect
              key={String(r) + '-' + String(c)}
              role="img"
              aria-label={'Série ' + String(r + 1) + ', Categoria ' + String(c + 1)}
              tabIndex={tabIndexOf(r, c)}
              data-row={r}
              data-column={c}
              onKeyDown={onKeyDown}
            />
          )),
        )}
      </svg>
      <button type="button">Depois</button>
    </>
  );
}

const mark = (name: string) => screen.getByRole('img', { name });

async function focusFirst(user: ReturnType<typeof userEvent.setup>) {
  await user.tab();
  await user.tab();
}

describe('useChartKeyboard', () => {
  it('has a single tab stop', async () => {
    const user = userEvent.setup();
    const { container } = render(<Grid />);
    expect(container.querySelectorAll('rect[tabindex="0"]')).toHaveLength(1);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Antes' })).toHaveFocus();
    await user.tab();
    expect(mark('Série 1, Categoria 1')).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Depois' })).toHaveFocus();
  });

  it('moves between categories with left and right', async () => {
    const user = userEvent.setup();
    render(<Grid />);
    await focusFirst(user);
    await user.keyboard('{ArrowRight}');
    expect(mark('Série 1, Categoria 2')).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(mark('Série 1, Categoria 1')).toHaveFocus();
  });

  it('moves between series with up and down', async () => {
    const user = userEvent.setup();
    render(<Grid />);
    await focusFirst(user);
    await user.keyboard('{ArrowDown}');
    expect(mark('Série 2, Categoria 1')).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(mark('Série 1, Categoria 1')).toHaveFocus();
  });

  it('jumps with Home and End', async () => {
    const user = userEvent.setup();
    render(<Grid />);
    await focusFirst(user);
    await user.keyboard('{ArrowDown}{End}');
    expect(mark('Série 2, Categoria 4')).toHaveFocus();
    await user.keyboard('{Home}');
    expect(mark('Série 2, Categoria 1')).toHaveFocus();
  });

  it('stops at the edges without wrapping', async () => {
    const user = userEvent.setup();
    render(<Grid />);
    await focusFirst(user);
    await user.keyboard('{ArrowLeft}{ArrowUp}');
    expect(mark('Série 1, Categoria 1')).toHaveFocus();
    await user.keyboard('{End}{ArrowRight}');
    expect(mark('Série 1, Categoria 4')).toHaveFocus();
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(mark('Série 3, Categoria 4')).toHaveFocus();
  });

  it('returns to the last active mark on the next Tab', async () => {
    const user = userEvent.setup();
    render(<Grid />);
    await focusFirst(user);
    await user.keyboard('{ArrowRight}');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Depois' })).toHaveFocus();
    await user.tab({ shift: true });
    expect(mark('Série 1, Categoria 2')).toHaveFocus();
  });

  it('prevents scrolling only on handled keys', () => {
    render(<Grid />);
    const first = mark('Série 1, Categoria 1');
    expect(fireEvent.keyDown(first, { key: 'ArrowRight' })).toBe(false);
    expect(fireEvent.keyDown(first, { key: 'a' })).toBe(true);
  });

  it('works with a single row', async () => {
    const user = userEvent.setup();
    render(<Grid rows={1} columns={3} />);
    await focusFirst(user);
    await user.keyboard('{ArrowDown}');
    expect(mark('Série 1, Categoria 1')).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(mark('Série 1, Categoria 2')).toHaveFocus();
  });

  it('keeps the tab stop inside a smaller grid', async () => {
    const user = userEvent.setup();
    const { container, rerender } = render(<Grid />);
    await focusFirst(user);
    await user.keyboard('{End}');
    rerender(<Grid columns={2} />);
    expect(mark('Série 1, Categoria 2')).toHaveAttribute('tabindex', '0');
    expect(container.querySelectorAll('rect[tabindex="0"]')).toHaveLength(1);
  });
});
