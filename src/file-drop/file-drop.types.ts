import type { ComponentPropsWithRef } from 'react';

/** Avisos dos arquivos recusados, sobrescrevíveis por quem usa. */
export interface FileDropLabels {
  /** Arquivo fora de `accept`. */
  rejectedType: (name: string) => string;
  /** Arquivo acima de `maxSize`; `limit` já vem formatado. */
  rejectedSize: (name: string, limit: string) => string;
  /** Arquivo a mais quando a área não é `multiple`. */
  rejectedCount: (name: string) => string;
}

export interface FileDropProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'onChange' | 'onDragEnter' | 'onDragLeave' | 'onDragOver' | 'onDrop' | 'onPaste'
> {
  /** Texto do botão que abre a escolha de arquivo. */
  label: string;
  /** Tipos aceitos, no formato do atributo `accept` (`image/*,.txt`). */
  accept?: string;
  /** Aceita mais de um arquivo por vez; sem ele entrega só o primeiro e avisa dos outros. */
  multiple?: boolean;
  /** Tamanho máximo de cada arquivo, em bytes. */
  maxSize?: number;
  /** Chamada com os arquivos aceitos, escolhidos, soltos ou colados. */
  onFiles: (files: File[]) => void;
  /** Recebe também os arquivos colados na página. */
  paste?: boolean;
  /** Texto de ajuda abaixo da área. */
  help?: string;
  /** Mensagem de erro externa; vale mais que o aviso de arquivo descartado. */
  error?: string;
  /** Textos que trocam os padrões em pt-br. */
  labels?: Partial<FileDropLabels>;
  /** Locale do tamanho no aviso de limite. Padrão: `pt-BR`. */
  locale?: string;
}
