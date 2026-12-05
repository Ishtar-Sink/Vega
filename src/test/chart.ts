import { act } from '@testing-library/react';

// O jsdom não implementa o `ResizeObserver`; os testes de gráfico instalam este, com a largura controlada.
const original: typeof ResizeObserver | undefined =
  'ResizeObserver' in globalThis ? globalThis.ResizeObserver : undefined;

function entry(target: Element, width: number): ResizeObserverEntry {
  return {
    target,
    contentRect: { x: 0, y: 0, top: 0, left: 0, width, height: 0, right: width, bottom: 0 },
  } as unknown as ResizeObserverEntry;
}

/**
 * Instala um `ResizeObserver` falso que informa a largura dada a cada alvo observado.
 * Devolve `resize`, que muda a largura e avisa todos os observadores.
 */
export function mockResizeObserver(width = 480): { resize: (width: number) => void } {
  let current = width;
  const observers = new Set<FakeResizeObserver>();

  class FakeResizeObserver implements ResizeObserver {
    targets = new Set<Element>();
    callback: ResizeObserverCallback;

    constructor(callback: ResizeObserverCallback) {
      this.callback = callback;
      observers.add(this);
    }

    observe(target: Element): void {
      this.targets.add(target);
      // O navegador também informa a largura logo depois de observar.
      this.callback([entry(target, current)], this);
    }

    unobserve(target: Element): void {
      this.targets.delete(target);
    }

    disconnect(): void {
      this.targets.clear();
      observers.delete(this);
    }

    notify(): void {
      if (this.targets.size === 0) return;
      this.callback(
        [...this.targets].map((target) => entry(target, current)),
        this,
      );
    }
  }

  globalThis.ResizeObserver = FakeResizeObserver;
  return {
    resize(next) {
      current = next;
      act(() => {
        for (const observer of observers) observer.notify();
      });
    },
  };
}

/** Devolve o `ResizeObserver` original do ambiente, ou o remove se não havia. */
export function restoreResizeObserver(): void {
  if (original) {
    globalThis.ResizeObserver = original;
    return;
  }
  Reflect.deleteProperty(globalThis, 'ResizeObserver');
}
