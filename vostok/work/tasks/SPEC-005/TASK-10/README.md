# TASK-10: Montar o lote 2

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** pending
- **Onda:** 5
- **Dependências:** TASK-07

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Montar o lote 2
- **Tipo:** tarefa
- **Descrição:** Monta Autocomplete, TagField, ColorField, ColorPicker, Calendar, DateField, TimeField, DateTimeField, PeriodField e MoneyField, com variantes e estados, e grava as linhas no mapa.
- **Critérios de aceite:**
  - [ ] Os dez componentes do lote 2 estão no arquivo "Vega" com o nome exportado no código (RF-07, CT-12).
  - [ ] Cada componente do lote 2 tem uma variante por estado (padrão, mouse em cima, foco e desabilitado) e os sete campos com mensagem de erro têm também a variante de erro, 47 variantes no total (RF-10, RF-11, CT-07).
  - [ ] Nenhuma cor, raio, espaço ou texto dos componentes do lote 2 fica sem variável ou estilo (RF-12).
  - [ ] A descrição de cada componente do lote 2 cita o pacote, o nome exportado e a pasta em `src/` (RF-13).
  - [ ] O mapa em `docs/figma.md` tem uma linha por componente do lote 2, com o lote 2, o nó no Figma e o estado "em dia" (RF-07, CT-12).
  - [ ] O desenho de cada componente do lote 2 corresponde ao componente do código, com os ícones e componentes internos como instâncias (RF-10, RF-12).
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-07
