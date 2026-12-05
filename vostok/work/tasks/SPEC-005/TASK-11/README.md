# TASK-11: Montar o lote 3

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** pending
- **Onda:** 6
- **Dependências:** TASK-08

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Montar o lote 3
- **Tipo:** tarefa
- **Descrição:** Monta os 21 componentes do lote 3, de EmptyState a Prose, com variantes e estados, e grava as linhas no mapa.
- **Critérios de aceite:**
  - [ ] Os 21 componentes do lote 3, inclusive os exports extras das pastas, estão no arquivo "Vega" com o nome exportado no código (RF-08, CT-13).
  - [ ] Cada componente do lote 3 com tom, tamanho ou estado tem uma variante por combinação, os sem variação são componentes simples, e o FormActions tem a variante de carregamento, 84 variantes no total (RF-10, RF-11, CT-07).
  - [ ] Nenhuma cor, raio, espaço ou texto dos componentes do lote 3 fica sem variável ou estilo, inclusive os gradientes do BrandLogo e do ItemSwatch (RF-12).
  - [ ] A descrição de cada componente do lote 3 cita o pacote, o nome exportado e a pasta em `src/`, com o subcaminho próprio no Prose (RF-13).
  - [ ] O mapa em `docs/figma.md` tem uma linha por componente do lote 3, com o lote 3, o nó no Figma e o estado "em dia" (RF-08, CT-13).
  - [ ] O desenho de cada componente do lote 3 corresponde ao componente do código, com os ícones e componentes internos como instâncias (RF-10, RF-12).
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-08
