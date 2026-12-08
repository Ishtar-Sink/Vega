import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { axe } from 'vitest-axe';
import { DataTable } from './data-table';

const css = readFileSync(join(import.meta.dirname, 'data-table.module.css'), 'utf8');

type Row = { id: string; title: string; status: string; done: number };

const ROWS: Row[] = [
  { id: 'SPEC-001', title: 'Catálogo', status: 'Aprovada', done: 3 },
  { id: 'SPEC-002', title: 'Busca', status: 'Em execução', done: 1 },
];

const COLUMNS = [
  { id: 'spec', header: 'Spec', cell: (r: Row) => r.id + ' ' + r.title },
  { id: 'status', header: 'Status', cell: (r: Row) => r.status },
  {
    id: 'done',
    header: 'Tarefas',
    cell: (r: Row) => r.done,
    align: 'end' as const,
    width: '25%',
  },
];

const hrefOf = (r: Row) => '/specs/' + r.id;

describe('DataTable', () => {
  it('has no axe violations', async () => {
    const actionColumn = {
      id: 'acao',
      header: 'Ação',
      cell: () => <button type="button">Arquivar</button>,
    };
    const plain = render(
      <DataTable caption="Specs" columns={COLUMNS} rows={ROWS} rowKey={(r) => r.id} />,
    );
    expect(await axe(plain.container)).toHaveNoViolations();
    plain.unmount();

    const linked = render(
      <DataTable
        caption="Specs"
        columns={[...COLUMNS, actionColumn]}
        rows={ROWS}
        rowKey={(r) => r.id}
        rowHref={hrefOf}
      />,
    );
    expect(await axe(linked.container)).toHaveNoViolations();
    linked.unmount();

    const empty = render(
      <DataTable caption="Specs" columns={COLUMNS} rows={[]} rowKey={(r) => r.id} />,
    );
    expect(await axe(empty.container)).toHaveNoViolations();
  });

  it('renders the caption, the headers and the rows in order', () => {
    render(<DataTable caption="Specs" columns={COLUMNS} rows={ROWS} rowKey={(r) => r.id} />);
    expect(screen.getByRole('table', { name: 'Specs' })).toBeInTheDocument();
    const headers = screen.getAllByRole('columnheader').map((h) => h.textContent);
    expect(headers).toEqual(['Spec', 'Status', 'Tarefas']);
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(3);
    const texts = (row: HTMLElement) =>
      within(row)
        .getAllByRole('cell')
        .map((c) => c.textContent);
    expect(texts(rows[1] as HTMLElement)).toEqual(['SPEC-001 Catálogo', 'Aprovada', '3']);
    expect(texts(rows[2] as HTMLElement)).toEqual(['SPEC-002 Busca', 'Em execução', '1']);
  });

  it('applies the column alignment and width', () => {
    render(<DataTable caption="Specs" columns={COLUMNS} rows={ROWS} rowKey={(r) => r.id} />);
    const done = screen.getByRole('columnheader', { name: 'Tarefas' });
    expect(done.className).toContain('alignEnd');
    expect(done.style.width).toBe('25%');
    expect(screen.getByRole('cell', { name: '3' }).className).toContain('alignEnd');
    const spec = screen.getByRole('columnheader', { name: 'Spec' });
    expect(spec.className).toContain('alignStart');
    expect(spec.style.width).toBe('');
  });

  it('keeps each row element when the rows are reordered', () => {
    const props = { caption: 'Specs', columns: COLUMNS, rowKey: (r: Row) => r.id };
    const { rerender } = render(<DataTable {...props} rows={ROWS} />);
    const before = screen.getByText('SPEC-001 Catálogo').closest('tr');
    rerender(<DataTable {...props} rows={[ROWS[1] as Row, ROWS[0] as Row]} />);
    const after = screen.getByText('SPEC-001 Catálogo').closest('tr');
    expect(after).toBe(before);
    expect(screen.getAllByRole('row')[2]).toBe(after);
  });

  it('turns the row into a link on the first column', () => {
    const props = { caption: 'Specs', columns: COLUMNS, rows: ROWS, rowKey: (r: Row) => r.id };
    const { unmount } = render(<DataTable {...props} rowHref={hrefOf} />);
    expect(screen.getAllByRole('link')).toHaveLength(2);
    const link = screen.getByRole('link', { name: 'SPEC-001 Catálogo' });
    expect(link).toHaveAttribute('href', '/specs/SPEC-001');
    const row = link.closest('tr');
    expect(row?.querySelector('td')).toContainElement(link);
    expect(row?.className).toContain('linkRow');
    unmount();

    const { container } = render(<DataTable {...props} />);
    expect(screen.queryAllByRole('link')).toEqual([]);
    expect(container.querySelector('.linkRow, [class*="linkRow"]')).toBeNull();
  });

  it('keeps buttons of the other cells out of the link', async () => {
    const user = userEvent.setup();
    const onArchive = vi.fn();
    const columns = [
      ...COLUMNS,
      {
        id: 'acao',
        header: 'Ação',
        cell: () => (
          <button type="button" onClick={onArchive}>
            Arquivar
          </button>
        ),
      },
    ];
    render(
      <DataTable
        caption="Specs"
        columns={columns}
        rows={ROWS}
        rowKey={(r) => r.id}
        rowHref={hrefOf}
      />,
    );
    const link = screen.getByRole('link', { name: 'SPEC-001 Catálogo' });
    const linkClick = vi.fn();
    link.addEventListener('click', (e) => {
      e.preventDefault();
      linkClick();
    });
    const button = screen.getAllByRole('button', { name: 'Arquivar' })[0] as HTMLElement;
    expect(link.contains(button)).toBe(false);
    await user.click(button);
    expect(onArchive).toHaveBeenCalledTimes(1);
    expect(linkClick).not.toHaveBeenCalled();

    button.blur();
    await user.tab();
    expect(screen.getByRole('region', { name: 'Specs' })).toHaveFocus();
    await user.tab();
    expect(link).toHaveFocus();
    await user.tab();
    expect(button).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onArchive).toHaveBeenCalledTimes(2);
    expect(linkClick).not.toHaveBeenCalled();
  });

  it('shows the empty content in place of the body', () => {
    const props = { caption: 'Specs', columns: COLUMNS, rows: [], rowKey: (r: Row) => r.id };
    const { rerender } = render(<DataTable {...props} empty="Nenhuma spec." />);
    expect(screen.getAllByRole('columnheader')).toHaveLength(3);
    const cell = screen.getByRole('cell');
    expect(cell).toHaveTextContent('Nenhuma spec.');
    expect(cell).toHaveAttribute('colspan', '3');
    rerender(<DataTable {...props} />);
    expect(screen.getByRole('cell')).toHaveTextContent('Nenhum item.');
  });

  it('passes className, style, data attributes and ref to the table', () => {
    const ref = createRef<HTMLTableElement>();
    render(
      <DataTable
        ref={ref}
        caption="Specs"
        columns={COLUMNS}
        rows={ROWS}
        rowKey={(r) => r.id}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="tabela"
      />,
    );
    const table = screen.getByTestId('tabela');
    expect(table.tagName).toBe('TABLE');
    expect(table.className).toContain('extra');
    expect(table.className).toContain('root');
    expect(table.style.marginTop).toBe('4px');
    expect(ref.current).toBe(table);
  });

  it('stacks the interactive cells above the row link', () => {
    expect(css).toMatch(/\.rowLink::after\s*\{[^}]*position:\s*absolute;[^}]*inset:\s*0/);
    expect(css).toMatch(/\.linkRow\s*\{[^}]*position:\s*relative/);
    expect(css).toMatch(
      /\.linkRow td:not\(:first-child\) :is\(a, button, input, select, textarea, \[tabindex\]\)\s*\{[^}]*position:\s*relative;[^}]*z-index/,
    );
  });

  it('animates the row hover only with motion tokens and stops with reduced motion', () => {
    const values = [...css.matchAll(/transition:\s*([^;]+);/g)].map((m) => m[1] as string);
    expect(values.length).toBeGreaterThan(0);
    for (const value of values.filter((v) => v !== 'none')) {
      expect(value).not.toMatch(/\d/);
    }
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\.linkRow[^{]*\{[^}]*transition:\s*none/,
    );
  });

  it('breaks the cells only between words and scrolls sideways', () => {
    expect(css).not.toMatch(/overflow-wrap:\s*anywhere/);
    expect(css).toMatch(/\.scroll\s*\{[^}]*overflow-x:\s*auto/);
    expect(css).toMatch(/\.scroll\s*\{[^}]*max-inline-size:\s*100%/);
  });

  it('wraps the table in a focusable, named scroll region', async () => {
    const user = userEvent.setup();
    render(<DataTable caption="Specs" columns={COLUMNS} rows={ROWS} rowKey={(r) => r.id} />);
    const table = screen.getByRole('table', { name: 'Specs' });
    const region = screen.getByRole('region', { name: 'Specs' });
    expect(table.parentElement).toBe(region);
    expect(region.tagName).toBe('DIV');
    expect(region.className).toContain('scroll');
    expect(region).toHaveAttribute('tabindex', '0');
    expect(region).toHaveAttribute('aria-labelledby', table.querySelector('caption')?.id);
    await user.tab();
    expect(region).toHaveFocus();
  });

  it('keeps the stylesheet free of literal colors, pixels and durations', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
    expect(css).not.toMatch(/rgb\(/);
  });
});
