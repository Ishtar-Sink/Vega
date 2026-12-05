# TASK-05: Legenda e dica

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** pending
- **Onda:** 3
- **Dependências:** TASK-03, TASK-04

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Legenda e dica
- **Tipo:** historia
- **Descrição:** Componentes `ChartLegend` (clique, teclado e `aria-pressed`, sozinho) e `ChartTooltip` (conteúdo, `formatValue` e `labels`, sozinho), no código e no Figma.
- **Critérios de aceite:**
  - [ ] A legenda lista cada série com a cor e o nome, e as séries a partir da nona aparecem juntas como "Outros", na cor neutra (RF-16, RF-08).
  - [ ] Cada item da legenda liga e desliga a série com clique, Enter ou espaço, e o estado é anunciado como pressionado ou não (RF-16, CT-15).
  - [ ] Desligar uma série não muda a cor das outras; a série desligada fica com a amostra vazada e o nome mais apagado (RF-16, RN-01).
  - [ ] A dica mostra a categoria e, para cada série, a cor, o nome e o valor formatado por `formatValue`, com os textos de `labels` (RF-17, RF-21, CT-16).
  - [ ] A dica descreve o grupo do gráfico pelo `aria-describedby` e não tem elemento focável (RF-17).
  - [ ] Legenda e dica passam no axe, repassam as props nativas e o `ref`, animam só com os tokens de movimento e param com o movimento reduzido, e o texto usa só os tokens de texto (RNF-05, RNF-06, RNF-08).
  - [ ] As pastas da legenda e da dica passam no TypeScript, no ESLint e no Prettier, sem cor nem medida literal e sem arquivo de produção acima de 200 linhas (RNF-04, [project/code-style-02], [project/code-style-08]).
  - [ ] ChartTooltip e ChartLegend estão na seção "Gráficos" do arquivo "Vega" no Figma, como componentes simples com a descrição do pacote e da pasta, sem valor solto, com linha `em dia` no mapa e entrada no retrato (RF-25).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-03, TASK-04
