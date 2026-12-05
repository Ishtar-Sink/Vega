### Concluída quando

- [x] O link de um frame alterado no Figma gera uma spec em rascunho que cita o link, os componentes da Vega usados e a cor nova do botão como diferença do código (RF-18, CT-16).

  > Como comprovar: rodar a Verificação e ver `spec_cita_link=1`, `componentes_sem_citacao=0` e `spec_cita_diferenca_do_botao=1` em `caminho-de-volta.txt`.

- [x] O elemento desenhado sem componente aparece na spec em rascunho como candidato a componente novo (CB-03).

  > Como comprovar: na saída da Verificação, ver `spec_cita_elemento_solto=1` e `spec_cita_componente_novo=1`.

- [x] O teste não deixa rastro: o frame original de formulário continua igual, a cópia foi apagada do Figma e a spec em rascunho do teste não existe mais (CT-16).

  > Como comprovar: na saída da Verificação, ver `original_diferencas=0`, `copia_restante=0` e `spec_restante=0`; rodar `vostok spec list draft` e ver a mesma lista do baseline.

- [x] O código da biblioteca não mudou durante o teste (RF-18).

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia.
