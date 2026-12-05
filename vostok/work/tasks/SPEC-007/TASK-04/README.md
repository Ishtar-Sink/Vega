# TASK-04: Variáveis de gráfico no Figma

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** pending
- **Onda:** 2
- **Dependências:** TASK-01

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Variáveis de gráfico no Figma
- **Tipo:** tarefa
- **Descrição:** Variáveis `chart/1` a `chart/8` no modo claro do arquivo "Vega" e paleta escura registrada em `docs/figma.md`.
- **Critérios de aceite:**
  - [ ] O arquivo "Vega" do Figma tem as variáveis `chart/1` a `chart/8`, do tipo cor, com os valores do tema claro do código, no único modo "light" da coleção "Vega" (RF-22, CT-20).
  - [ ] Cada variável de gráfico aponta para a variável CSS `--chart-N` do código e só pode ser usada em preenchimento e traço, nunca em texto (RF-22).
  - [ ] A seção "Tema escuro" de `docs/figma.md` explica que o arquivo tem só o modo claro e registra os oito valores escuros provisórios da paleta de gráficos, iguais aos do código (RF-22, CT-20).
  - [ ] O mapa de componentes e as demais seções de `docs/figma.md` ficam como estavam.
- **Rótulos:** SPEC-007, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-01
