# TASK-03: Núcleo dos gráficos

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

- **Título:** Núcleo dos gráficos
- **Tipo:** tarefa
- **Descrição:** Escalas, eixos, medição do contêiner, cor pela série, agrupamento em "Outros", intervalo regular de tempo, rótulos, navegação por teclado e o contexto do `ChartFrame` com o aviso em desenvolvimento fora dele, internos em `src/chart-core`, com testes de unidade; o baseline mede o tamanho do `dist` antes dos gráficos.
- **Critérios de aceite:**
  - [ ] Cada série recebe a cor pela posição dela na lista, uma série pode fixar a própria posição e, com a posição repetida, a segunda recebe a próxima livre com aviso só em desenvolvimento (RF-07, CB-08).
  - [ ] Com dez séries, oito ficam coloridas e as duas últimas viram uma série "Outros" na cor da borda, com os valores somados, e nunca aparece uma nona cor (RF-08, CT-08, RN-02).
  - [ ] Esconder uma série não muda a cor das que ficam, e "Outros" só some quando todas as séries dele estão escondidas (RN-01).
  - [ ] As escalas arredondam o eixo para números redondos com o zero incluído, dividem as categorias em faixas e empilham os valores negativos abaixo do zero, separados dos positivos (CB-02, RN-05).
  - [ ] Uma hora sem dado continua no eixo de tempo, e a linha quebra nela em vez de ligar os vizinhos por cima (CB-09).
  - [ ] O gráfico acompanha a largura do contêiner, redesenha quando ela muda e não desenha nada com largura zero (RF-20, CT-19, CB-04).
  - [ ] As marcas têm uma só parada de Tab, as setas mudam de categoria e de série, Home e End vão à primeira e à última categoria, sem dar a volta nas bordas, e cada marca tem nome com série, categoria e valor (RF-19).
  - [ ] Um gráfico com duas ou mais séries fora do quadro de gráfico avisa no console em desenvolvimento, e fica em silêncio dentro do quadro, com uma série só ou em produção (RF-18).
  - [ ] Os textos padrão estão em português e os números são formatados no idioma pedido (RF-21).
  - [ ] Os rótulos dos eixos usam a cor de texto suave, nunca a cor de uma série, ficam fora do leitor de tela, e as marcas só animam com os tokens de movimento, sem animação com movimento reduzido (RNF-06, RNF-08).
  - [ ] O núcleo passa no TypeScript, no ESLint e no Prettier, não declara cor literal, nenhum arquivo de produção passa de 200 linhas e nada dele é exportado pelo índice do pacote ([project/code-style-01], [project/code-style-02], [project/code-style-08]).
- **Rótulos:** SPEC-007, julgamento
- **Estimativa:** julgamento
- **Bloqueada por:** TASK-01
