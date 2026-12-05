### Concluída quando

- [x] Todo componente exportado pela biblioteca e pelo Prose, sem o ToastRegion, tem uma linha própria no mapa do Figma, com o lote, o nó e o estado, e cada ícone tem a sua linha (RF-16, CT-17).

  > Como comprovar: rodar a Verificação e ver `faltando=0`, `sobrando=0`, `duplicados=0`, `toast_region=0`, `lote_divergente=0` e `no_divergente=0` em `mapa-e-valores.txt`.

- [x] Componente que mudou no código depois de entrar no Figma aparece no mapa como desatualizado, e os demais como em dia (CB-04).

  > Como comprovar: na saída da Verificação, ver `estado_divergente=0`; abrir `docs/figma.md` e ver `desatualizado` só nas linhas dos componentes cuja pasta em `src/` mudou desde a aprovação da spec.

- [x] Nenhum componente do arquivo "Vega" tem cor, raio, espaço ou texto sem variável ou estilo ligado, nem nos retratos dos lotes nem na leitura do arquivo inteiro (RF-12, CT-08).

  > Como comprovar: na saída da Verificação, ver `retratos_faltando=0`, `unbound_lotes=0` e `unbound_arquivo=0`; abrir `vostok/work/tasks/SPEC-005/figma/conferencia.json` e ver `"unbound": 0`.

- [x] O arquivo não guarda sobra do teste do caminho de volta e o código da biblioteca não mudou (RF-12).

  > Como comprovar: na saída da Verificação, ver `copias_de_teste=0`; rodar `git status --porcelain -- src` e ver a saída vazia.
