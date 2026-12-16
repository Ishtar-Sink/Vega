import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import {
  DEFAULT_BREADCRUMBS_LABELS,
  DEFAULT_MAX_ITEMS,
  MIN_TAIL_ITEMS,
  MIN_VISIBLE_ITEMS,
} from './breadcrumbs.constants';
import styles from './breadcrumbs.module.css';
import type { BreadcrumbItem, BreadcrumbsProps, RenderBreadcrumbLink } from './breadcrumbs.types';

interface CrumbProps {
  item: BreadcrumbItem;
  last: boolean;
  renderLink: RenderBreadcrumbLink | undefined;
}

function Crumb({ item, last, renderLink }: CrumbProps) {
  const content: ReactNode = (
    <>
      {item.adornment === undefined ? null : (
        <span className={styles.adornment}>{item.adornment}</span>
      )}
      <span className={styles.label}>{item.label}</span>
    </>
  );
  if (last) {
    return (
      <span className={styles.current} aria-current="page">
        {content}
      </span>
    );
  }
  if (item.href === undefined) return <span className={styles.text}>{content}</span>;
  if (renderLink) return renderLink(item, { className: styles.link ?? '', children: content });
  return (
    <a href={item.href} className={styles.link}>
      {content}
    </a>
  );
}

function Separator() {
  return (
    <span className={styles.separator} aria-hidden="true">
      ›
    </span>
  );
}

interface MoreProps {
  hidden: readonly BreadcrumbItem[];
  renderLink: RenderBreadcrumbLink | undefined;
  label: string;
  leading: boolean;
}

function More({ hidden, renderLink, label, leading }: MoreProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape' || !open) return;
    event.preventDefault();
    setOpen(false);
    button.current?.focus();
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- o Esc fecha a lista, vindo do botão ou dos links dela
    <li className={styles.more} onKeyDown={handleKeyDown}>
      {leading ? <Separator /> : null}
      <button
        ref={button}
        type="button"
        className={styles.moreButton}
        aria-label={label}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => {
          setOpen((value) => !value);
        }}
      >
        …
      </button>
      {open ? (
        <ul id={listId} className={styles.menu}>
          {hidden.map((item) => (
            <li key={item.id}>
              <Crumb item={item} last={false} renderLink={renderLink} />
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/** Trilha de navegação; com mais níveis que `maxItems`, os do meio vão para o botão `…`. */
export function Breadcrumbs({
  items,
  maxItems = DEFAULT_MAX_ITEMS,
  keepFirst = true,
  renderLink,
  labels,
  className,
  ...rest
}: BreadcrumbsProps) {
  const text = { ...DEFAULT_BREADCRUMBS_LABELS, ...labels };
  const limit = Math.max(maxItems, keepFirst ? MIN_VISIBLE_ITEMS : MIN_TAIL_ITEMS);
  const collapsed = items.length > limit;
  const tailSize = keepFirst ? limit - 2 : limit;
  const headSize = keepFirst ? 1 : 0;
  const tailStart = collapsed ? items.length - tailSize : headSize;
  const tail = items.slice(tailStart);
  const hidden = collapsed ? items.slice(headSize, tailStart) : [];
  const first = keepFirst ? items[0] : undefined;
  const lastId = items[items.length - 1]?.id;

  return (
    <nav
      aria-label={text.navigation}
      {...rest}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      <ol className={styles.list}>
        {first === undefined ? null : (
          <li className={styles.item}>
            <Crumb item={first} last={first.id === lastId} renderLink={renderLink} />
          </li>
        )}
        {collapsed ? (
          <More hidden={hidden} renderLink={renderLink} label={text.more} leading={keepFirst} />
        ) : null}
        {tail.map((item, index) => (
          <li key={item.id} className={styles.item}>
            {keepFirst || collapsed || index > 0 ? <Separator /> : null}
            <Crumb item={item} last={item.id === lastId} renderLink={renderLink} />
          </li>
        ))}
      </ol>
    </nav>
  );
}

export type {
  BreadcrumbItem,
  BreadcrumbsLabels,
  BreadcrumbsProps,
  RenderBreadcrumbLink,
} from './breadcrumbs.types';
