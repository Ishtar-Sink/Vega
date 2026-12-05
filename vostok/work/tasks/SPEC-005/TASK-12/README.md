# TASK-12: Montar o lote 4: Timer, Countdown e ConnectionStatus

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

- **Título:** Montar o lote 4: Timer, Countdown e ConnectionStatus
- **Tipo:** tarefa
- **Descrição:** Monta Timer, Countdown e ConnectionStatus com variantes, e grava as linhas no mapa.
- **Critérios de aceite:**
  - [ ] Timer, Countdown e ConnectionStatus estão no arquivo "Vega" com o nome exportado no código (RF-09, CT-14).
  - [ ] O Countdown tem uma variante por tamanho, o ConnectionStatus uma por formato e estado de conexão, e o Timer é um componente simples, 12 variantes no total (RF-10).
  - [ ] Nenhuma cor, raio, espaço ou texto dos três componentes fica sem variável ou estilo (RF-12).
  - [ ] A descrição de cada um dos três componentes cita o pacote, o nome exportado e a pasta em `src/` (RF-13).
  - [ ] O mapa em `docs/figma.md` tem uma linha para Timer, Countdown e ConnectionStatus, com o lote 4, o nó no Figma e o estado "em dia" (RF-09, CT-14).
  - [ ] O desenho dos três componentes corresponde ao componente do código, com os ícones e o IconButton como instâncias (RF-10, RF-12).
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-07
