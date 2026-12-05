<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria `docs/figma.md` com a estrutura de "Contratos e interfaces" da spec e uma seção "Tema escuro", e acrescenta ao README a seção "Figma" que aponta para ele.

**Como funciona**

O documento é montado a partir do retrato `arquivo.json` da TASK-01: o link vem da `url` e o texto da seção "Tema escuro" vem de `modes_ok`. Nada é lido do Figma nesta tarefa.

A tabela "Componentes" nasce só com o cabeçalho; cada lote (TASK-06, 07, 08, 10, 11 e 12) acrescenta as próprias linhas, com o id do nó, e a TASK-14 confere o mapa completo. A seção "Do Figma para o código" traz os três passos da spec e um parágrafo com o que a spec em rascunho cita.

A Verificação lê o documento e o README com um script e compara com o retrato, em vez de procurar texto solto, para pegar link trocado ou registro do tema escuro em desacordo com a checagem.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `docs/figma.md` | Criado: título, link, tabela vazia, caminho de volta e tema escuro | RF-16, RF-17, CT-01, CT-15, CT-20 |
| `README.md`, antes de `## Sobre o nome` | Seção `## Figma` com o link para `docs/figma.md` | RF-19, CT-18 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Cabeçalho da tabela igual ao da spec (`Componente`, `Lote`, `Nó no Figma`, `Estado`) | Outros nomes de colunas | É o contrato da spec, e os lotes e a TASK-14 leem a tabela por ele |
| Seção "Tema escuro" no fim do documento, com `Aceito:` ou `Recusado:` | Registrar a recusa só na resposta ao usuário | CT-20 exige o registro em `docs/figma.md` |
| Seção "Figma" do README entre "Tema próprio" e "Sobre o nome" | No fim, depois da licença | Fica junto das seções de uso, antes das notas sobre o nome e a licença |
| Parágrafo extra no caminho de volta (o que a spec cita e o candidato a componente novo) | Só os três passos | Deixa explícito no guia o resultado esperado de RF-18 e CB-03, sem mudar os passos |

**Riscos**

- A TASK-01 não gravou o retrato: o passo 1 para.
- O README fica fora do Prettier (`*.md` no `.prettierignore`), então nada formata o texto: o bloco é copiado como está.

**Referências**

RF-16, RF-17, RF-19, CT-01, CT-15, CT-18, CT-20 e CB-04 (estado `desatualizado` na tabela). Na onda 2, nenhuma outra tarefa muda `docs/figma.md` nem `README.md`; as TASK-03, 04 e 05 só trabalham no Figma.

**O que foi feito**

`docs/figma.md` foi criado com o link `https://www.figma.com/design/Arzmo5h6QLuT1Yn2aokL5X`, a equipe "Victor Batalha's team", a tabela `| Componente | Lote | Nó no Figma | Estado |` ainda sem linhas e a seção "Do Figma para o código", com os três passos do caminho de volta. A seção "Tema escuro" registra a recusa, porque `modes_ok` é `false` em `arquivo.json`. O `README.md` ganhou `## Figma` entre `## Tema próprio` e `## Sobre o nome`, com o link para `docs/figma.md`.

Ponto de atenção: os lotes acrescentam linhas no formato `| <Componente> | <lote> | <id> | em dia |`, que é o formato conferido pelas Verificações deles.
