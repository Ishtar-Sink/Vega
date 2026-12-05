# TASK-14: Conferir o mapa e os valores soltos

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** pending
- **Onda:** 8
- **Dependências:** TASK-06, TASK-10, TASK-11, TASK-12, TASK-13

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Conferir o mapa e os valores soltos
- **Tipo:** tarefa
- **Descrição:** Compara o mapa de `docs/figma.md` com os exports de `src/index.ts` e do Prose, e roda a contagem de valores sem variável no arquivo inteiro.
- **Critérios de aceite:**
  - [ ] Todo componente exportado pela biblioteca e pelo Prose, sem o ToastRegion, tem uma linha própria no mapa do Figma, com o lote, o nó e o estado, e cada ícone tem a sua linha (RF-16, CT-17).
  - [ ] Componente que mudou no código depois de entrar no Figma aparece no mapa como desatualizado, e os demais como em dia (CB-04).
  - [ ] Nenhum componente do arquivo "Vega" tem cor, raio, espaço ou texto sem variável ou estilo ligado, nem nos retratos dos lotes nem na leitura do arquivo inteiro (RF-12, CT-08).
  - [ ] O arquivo não guarda sobra do teste do caminho de volta e o código da biblioteca não mudou (RF-12).
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-06, TASK-10, TASK-11, TASK-12, TASK-13
