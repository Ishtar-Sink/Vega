<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Testa o caminho de volta numa cópia do frame de formulário: o link da cópia alterada gera uma spec em rascunho, conferida e depois apagada com a cópia.

**Como funciona**

Um script do Figma tira o retrato do frame de formulário das telas de exemplo, duplica o frame, troca à mão o preenchimento do primeiro Button da cópia por `#ff00aa` (cor fora dos tokens) e acrescenta um retângulo "Selo promocional" sem componente. O resultado vai para o retrato `caminho-de-volta.json`, com o link da cópia, os componentes de topo usados e o retrato do original.

Com o link, o agente segue o roteiro "Do Figma para o código" de `docs/figma.md`: lê a cópia com `get_design_context` e `get_screenshot`, compara com os exports de `src/index.ts` e cria a spec em rascunho com `vostok spec new`, preenchida como na skill `create-spec`. O texto do rascunho é copiado para o retrato antes de ele ser apagado, porque a Verificação precisa dele depois da limpeza.

Por fim, a cópia é removida do Figma, o original é retratado de novo e o rascunho é apagado. A Verificação compara os dois retratos do original, confere que a spec citava o link, cada componente usado, a cor nova do Button e o selo como componente novo, e que nada sobrou.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `vostok/work/tasks/SPEC-005/figma/caminho-de-volta.json` | Criado com o link da cópia, os componentes usados, o botão alterado, o elemento solto, o texto do rascunho e o original antes e depois | Prova do caminho de volta e do candidato a componente novo (RF-18, CT-16, CB-03) |
| Arquivo "Vega" no Figma | Cópia do frame de formulário criada e apagada no mesmo teste | O teste não pode mexer no frame original (CT-16) |
| `vostok/work/specs/draft/` | Spec em rascunho criada e apagada no mesmo teste | O caminho de volta gera spec, nunca muda o código (RN-02) |
| `vostok/config/sequences.yml` | Contador de specs avançado pelo `vostok spec new` do teste e mantido | O agente não edita `config/`, e o ID gasto não é reaproveitado |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Alterar o botão com uma cor solta, `#ff00aa` | Trocar para outra variante existente de Button | Uma variante existente não é diferença do código; a cor solta força "variante nova ou token novo" (RF-18) |
| Retângulo "Selo promocional" como elemento solto | Texto solto | O retângulo não precisa carregar fonte e é inequívoco como elemento sem componente (CB-03) |
| Guardar o texto do rascunho no retrato antes de apagá-lo | Verificar o rascunho antes da limpeza | A Verificação roda depois da limpeza e precisa conferir o conteúdo e a ausência do arquivo |
| Retrato do original por nó (tipo, nome, tamanho, componente, texto e preenchimento) | Comparar só por print | A comparação textual dá zero ou um sem interpretação |

**Riscos**

- A tela de formulário da TASK-09 sem Button: o script para com erro, a cópia é apagada e a tarefa para com aviso.
- A spec em rascunho criada durante a condução da SPEC-005 é só artefato do teste: ela não é refinada e é apagada no mesmo passo; `vostok spec list draft` no baseline confirma que a lista volta igual.
- Componentes aninhados (como ícones dentro do Button) não entram em `componentes_usados`, que lista só as instâncias de topo, para a spec citar o que foi desenhado.

**Referências**

RF-18, CT-16 e CB-03, com FA-04 e RN-02. Lê os retratos `arquivo.json` (TASK-01) e `telas.json` (TASK-09) e o `docs/figma.md` (TASK-02). Única tarefa da onda 7, sem arquivo em comum; a TASK-14 depende dela para contar valores soltos sem a cópia.

**Como ficou**

- Cópia `37:421` do frame `30:193`, com o primeiro Button ("Cancelar", variante secondary) preenchido com `#ff00aa` e o retângulo "Selo promocional" (120×32, amarelo) no fim.
- A leitura pelo link com `get_design_context` devolveu os mesmos 9 componentes do retrato (Button, Checkbox, PageHeader, RadioGroup, SegmentedField, SelectField, Switch, TextAreaField, TextField) e mostrou o botão com `bg-[#f0a]`, sem variável, e o retângulo sem componente.
- A spec em rascunho do teste foi a SPEC-006, apagada no fim; o contador em `vostok/config/sequences.yml` ficou em 7, sem reaproveitar o ID.
- `figma/caminho-de-volta.json` guarda o texto do rascunho e o retrato do frame original antes e depois (56 nós, iguais).
