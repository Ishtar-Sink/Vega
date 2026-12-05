# TASK-06: Montar os ícones

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** pending
- **Onda:** 3
- **Dependências:** TASK-02, TASK-03

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Montar os ícones
- **Tipo:** tarefa
- **Descrição:** Monta os ícones de `src/icons` (interface com `size=16/20/24`, visualização em 18 px) ligados às variáveis de cor, cada um com a descrição no formato de "Contratos e interfaces", e grava as linhas deles no mapa.
- **Critérios de aceite:**
  - [ ] Cada ícone de interface do código está no Figma como um conjunto com os tamanhos 16, 20 e 24, e cada ícone de visualização é um componente de 18 px, com o nome exportado (RF-09, CT-14).
  - [ ] Nenhum ícone tem cor sem variável ligada: o traço usa a variável da cor do texto (RF-12).
  - [ ] A descrição de cada ícone no Figma cita o pacote, o nome exportado e a pasta `src/icons/` (RF-13).
  - [ ] O mapa em `docs/figma.md` tem uma linha por ícone, no lote 4, com o nó do Figma e o estado "em dia" (RF-09).
  - [ ] O código não mudou: o Figma segue o código como fonte de verdade.
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-02, TASK-03
