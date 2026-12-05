<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Monta na página "Telas de exemplo" do arquivo "Vega" os frames `Formulário` e `Listagem`, só com instâncias dos componentes do lote 1, e grava o retrato da página para a Verificação.

**Como funciona**

As telas são montadas pelo `use_figma` com instâncias dos componentes das TASK-07 e TASK-08. Frames de layout com auto-layout organizam as instâncias; eles não têm texto e têm preenchimento, padding e gap ligados a variáveis. Os textos de exemplo entram pelas propriedades de texto das instâncias.

Um script de leitura grava `vostok/work/tasks/SPEC-005/figma/telas.json` com as instâncias de primeiro nível de cada tela, o componente de cada uma, os nós soltos e os valores sem variável dos frames de layout. A Verificação confere as duas telas, os componentes mínimos de cada uma, que todo componente é exportado por `src/index.ts` e vem do próprio arquivo, e que não há nó solto.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Arquivo "Vega" no Figma, página "Telas de exemplo" | Frames `Formulário` (x = 0) e `Listagem` (x = 1360) | RF-14, CT-10 |
| `vostok/work/tasks/SPEC-005/figma/telas.json` | Retrato da página, lido do Figma | Base da Verificação |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Só componentes do lote 1 | Esperar os lotes 2 e 3 (FormActions, FormGrid) | O plano põe a tarefa logo depois do lote 1; o lote 3 corre em paralelo |
| Botões "Cancelar" e "Salvar" como instâncias de Button num frame de layout | FormActions | O FormActions é do lote 3, montado em paralelo na TASK-11 |
| Frames de layout sem texto, com valores ligados a variáveis | Agrupar tudo num único componente de tela | "Só instâncias" vale para os elementos visíveis; o layout precisa de contêineres, e eles seguem a regra de nenhum valor solto |
| Cada item da listagem como Card, Badge e MenuButton lado a lado | Pôr o Badge dentro do Card | Uma instância não aceita filhos novos no Figma; sem um espaço do próprio Card para isso, o selo fica ao lado |
| Nomes fixos `Formulário` e `Listagem` | Nomes livres | A TASK-13 duplica o frame `Formulário` pelo nome |

**Riscos**

- Se o Card, o Toolbar ou o PageHeader da TASK-08 não tiverem propriedades de texto, os textos são trocados nos nós de dentro da instância, o que continua sem elemento solto.
- Uma instância de outro arquivo apareceria como `de_fora_do_arquivo`; o arquivo "Vega" não usa bibliotecas publicadas.

**Referências**

RF-14 e CT-10; o frame `Formulário` é a base do CT-16, na TASK-13. Arquivos em comum com a TASK-11, da mesma onda: nenhum.

**Como ficou**

- Página `1:3`: frame `Formulário` (`30:193`, x = 0) e frame `Listagem` (`30:255`, x = 1360), ambos com 1280 de largura, fundo `color/bg`, padding `space/8` e gap `space/6`.
- 23 instâncias de primeiro nível, nenhum nó solto e nenhum valor sem variável nos frames de layout.
- O RadioGroup do arquivo tem duas opções; a prioridade ficou com "Baixa" e "Alta", sem "Média", para não mudar o componente da TASK-07.
- A Toolbar não tem espaço de ação: o Button "Novo projeto" fica ao lado dela no frame de layout `Ferramentas`.
- Os selos ficam num frame `Selo` de 96 de largura, para os cartões terem a mesma largura nos três itens.
