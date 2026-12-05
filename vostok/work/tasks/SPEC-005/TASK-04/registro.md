## Registro de execução

| # | Data | Etapa | Resultado | Detalhe |
|---|---|---|---|---|
| 1 | 2026-12-05 | início | queued | aprovada em 2026-12-05T12:18:31Z; modelo: haiku |
| 2 | 2026-12-05 | baseline | coletado | 1 comando(s); códigos de saída: 0 |
| 3 | 2026-12-05 | começo | in_progress | saiu da fila |
| 4 | 2026-12-05 | evidências antecipadas | geradas | 2 evidências; a conferir: EV-01 variaveis-medida.txt |
| 5 | 2026-12-05 | execução | awaiting_review | evidências antecipadas geradas sem erro |
| 6 | 2026-12-05 | conferência | usuário | EV-01 conferida no chat |
| 7 | 2026-12-05 | evidências antecipadas | geradas | 2 evidências; a conferir: EV-02 variaveis-medida.png |
| 8 | 2026-12-05 | execução | awaiting_review | evidências antecipadas geradas sem erro |
| 9 | 2026-12-05 | conferência | usuário | EV-02 conferida no chat |
| 10 | 2026-12-05 | execução | executed | última evidência conferida |
| 11 | 2026-12-05 | testes | passed | testes reaproveitados da rodada de 2026-12-05T12:20:17Z (Verificação, Baseline e Mudar iguais) |
| 12 | 2026-12-05 | regressão | passed | 1 comando(s) iguais ao baseline |
| 13 | 2026-12-05 | evidências | passed | 2 evidência(s) em TASK-04/evidencias/; conferida(s) mantida(s): EV-01 variaveis-medida.txt, EV-02 variaveis-medida.png |
| 14 | 2026-12-05 | critérios | marcados | 1, 2, 3, 4, 5 |
| 15 | 2026-12-05 | conclusão | done | testes, regressão e evidências passed; critérios de conclusão marcados |

## Histórico de ajustes

| # | Data | Origem | Resumo |
|---|---|---|---|
| 1 | 2026-12-05 | revisor | Frações de espaço com _ no lugar do ponto (space/0_25) no gerador, nos passos e na Verificação, pelo critério de RF-22 (contagem segue 43); sem o caminho de parar por nome com ponto; acha a coleção Vega só pelo nome, sem criar coleção nem modo, e grava o valor em todos os modos |
| 2 | 2026-12-05 | agente | Script da Verificação numa função chamada logo depois do rótulo, porque o vostok envolve só a primeira linha do comando rotulado (ISS-001) |
