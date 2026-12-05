# Vega no Figma

Arquivo: https://www.figma.com/design/Arzmo5h6QLuT1Yn2aokL5X

A biblioteca da Vega no Figma, na equipe "Victor Batalha's team" (plano Free). O código é a fonte de verdade: as variáveis, os estilos e as variantes do Figma vêm de `src/theme/tokens.ts` e dos componentes em `src/`, nunca o contrário.

## Componentes

Cada lote acrescenta aqui as linhas dos próprios componentes, com o id do nó do conjunto de variantes ou do componente no Figma. O estado é `em dia` ou `desatualizado`, quando o componente mudou no código depois de entrar no Figma, até um lote atualizá-lo.

| Componente | Lote | Nó no Figma | Estado |
|---|---|---|---|

## Do Figma para o código

1. Copie o link do frame (botão direito › Copiar link).
2. Envie o link no chat pedindo para criar uma spec a partir do desenho.
3. O agente lê o frame, compara com os componentes e abre a spec em rascunho.

O agente lê o desenho com `get_design_context` e `get_screenshot` e compara com os componentes de `src/`. A spec em rascunho cita o link do frame, os componentes da Vega usados e o que difere do código: componente novo, variante nova ou token novo. Um elemento que não é instância de um componente do arquivo entra como candidato a componente novo. O desenho nunca muda o código direto: a spec segue o fluxo normal.

## Tema escuro

Recusado: o plano Free não aceitou um segundo modo na coleção "Vega", e o arquivo tem só o tema claro. O tema escuro fica fora desta entrega.
