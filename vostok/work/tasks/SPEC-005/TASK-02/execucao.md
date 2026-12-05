### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-16, RF-17, RF-18, RF-19, RF-21, CB-04, CT-01, CT-15, CT-18, CT-20 e a estrutura de `docs/figma.md` em "Contratos e interfaces")
- `vostok/work/tasks/SPEC-005/figma/arquivo.json` (retrato da TASK-01: `url`, `team` e `modes_ok`)
- `README.md` (seções `## Tema próprio` e `## Sobre o nome`, entre as quais entra a seção nova)

### Mudar

- `docs/figma.md` (criar): link do arquivo "Vega", tabela de componentes vazia para os lotes preencherem, passo a passo do caminho de volta e o resultado da checagem do tema escuro (RF-16, RF-17, CT-20).
- `README.md` (alterar): seção "Figma" que aponta para `docs/figma.md` (RF-19).

### Passos

1. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): guarde `url`, `team` e `modes_ok`. Se o arquivo não existir, **PARE**: a TASK-01 não terminou. Confira: `url` começa com `https://` e tem `/design/`.
2. `docs/figma.md` (criar): grave o texto abaixo, trocando `<url>` pelo `url` e `<team>` pelo `team` do passo 1, e a linha `<tema escuro>` por uma das duas linhas a seguir, conforme `modes_ok`:
   - `modes_ok` igual a `true`:

     ```text
     Aceito: a coleção "Vega" tem o modo "dark", com os valores de `dark` em `src/theme/tokens.ts` nas variáveis `color/*`; as variáveis `gradient/*` e `item-palette/*` repetem no "dark" o valor do claro.
     ```

   - `modes_ok` igual a `false`:

     ```text
     Recusado: o plano Free não aceitou um segundo modo na coleção "Vega", e o arquivo tem só o tema claro. O tema escuro fica fora desta entrega.
     ```

   ```markdown
   # Vega no Figma

   Arquivo: <url>

   A biblioteca da Vega no Figma, na equipe "<team>" (plano Free). O código é a fonte de verdade: as variáveis, os estilos e as variantes do Figma vêm de `src/theme/tokens.ts` e dos componentes em `src/`, nunca o contrário.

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

   <tema escuro>
   ```

   Confira: a primeira linha é `# Vega no Figma`, a linha `Arquivo:` tem o `url` exato do retrato e a seção `## Tema escuro` começa com `Aceito:` ou `Recusado:`, conforme `modes_ok`.
3. `README.md` (alterar): logo antes da linha `## Sobre o nome`, insira o bloco abaixo, seguido de uma linha em branco. Não mude nenhuma outra linha. Confira: `grep -n '^## ' README.md` mostra `## Figma` entre `## Tema próprio` e `## Sobre o nome`.

   ```markdown
   ## Figma

   Os tokens e os componentes da Vega também estão no Figma, no arquivo "Vega", para desenhar telas e propor mudanças sem escrever código. O link do arquivo, o mapa de cada componente e o caminho de um desenho até uma spec estão em [docs/figma.md](docs/figma.md).
   ```

4. Verificação (rodar): execute o bloco de "Verificação" a partir da raiz do projeto. Confira: todas as linhas com `ok`, `passos_caminho_de_volta=3/3` e código de saída 0.
