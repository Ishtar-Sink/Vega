import type { ComponentPropsWithRef, ReactNode } from 'react';

/** Painel do diálogo: o lateral ou o principal. */
export type SplitDialogPane = 'side' | 'main';

export interface SplitDialogProps extends Omit<
  ComponentPropsWithRef<'dialog'>,
  'title' | 'open' | 'onClose' | 'role' | 'children'
> {
  /** Abre o diálogo como modal (`showModal()`); ao ficar `false`, fecha e devolve o foco. */
  open: boolean;
  /** Título do diálogo, lido como nome acessível. */
  title: string;
  /** Selo antes do título, por exemplo o código do registro. */
  eyebrow?: ReactNode;
  /** Estado mostrado depois do título; some no celular. */
  status?: ReactNode;
  /** Chamado no Esc, no `cancel` nativo e no botão de fechar. */
  onClose: () => void;
  /** Painel lateral (esquerda). */
  side: ReactNode;
  /** Painel principal (direita). */
  main: ReactNode;
  /** Ações do rodapé. */
  footer: ReactNode;
  /** Nome do painel lateral e da aba dele no celular. Padrão: `Detalhes`. */
  sideLabel?: string;
  /** Nome do painel principal e da aba dele no celular. Padrão: `Conteúdo`. */
  mainLabel?: string;
  /** Nome da lista de abas do celular. Padrão: `Partes do diálogo`. */
  tabsLabel?: string;
  /** Nome do botão de fechar. Padrão: `Fechar (Esc)`. */
  closeLabel?: string;
  /** Painel ativo no celular, quando controlado. */
  pane?: SplitDialogPane;
  /** Chamado com o painel escolhido pelas abas. */
  onPaneChange?: (pane: SplitDialogPane) => void;
}
