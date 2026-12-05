---
type: knowledge
title: "Conhecimentos"
description: "Descobertas e peculiaridades do projeto sem documentação primária. Consulte antes de pesquisar ou investigar um assunto pouco documentado."
updated_at: 2026-12-05T14:11:23Z
---

# Conhecimentos

Descobertas e peculiaridades do projeto sem documentação primária. Consulte antes de pesquisar ou investigar um assunto pouco documentado.

Entradas criadas por `vostok memory add` e consultadas por `vostok memory search`. Não carregue este arquivo inteiro.

## KNW-001: Evidência da verificação roda só a linha após o rótulo

- **Data:** 2026-11-10
- **Status:** válido
- **Tags:** evidência, verificação, vostok-task-evidence, bash
- **Conhecimento:** O `vostok task evidence` (inclusive `--antecipada`) roda sozinha, num `bash` novo, só a linha que vem logo depois de `# evidência: <arquivo>` no bloco da Verificação. Funções, variáveis e `trap` definidos antes no bloco não existem nesse contexto: uma linha como `build_probe` falha com `command not found`. O `vostok task check` roda o bloco inteiro e passa, por isso o defeito só aparece nas evidências. A linha rotulada precisa ser autocontida, por exemplo uma subshell `( set -e; ...; )` numa linha só.
- **Como foi descoberto:** SPEC-001: a evidência `build-sonda.txt` da TASK-01 e `ci-local-passa.txt`/`ci-local-falha-lint.txt` da TASK-13 falharam no `--antecipada` com a verificação passando; a TASK-01 foi corrigida com a linha autocontida (ajuste 1).
- **Validade:** Vostok 0.5.x. Vale enquanto o `vostok task evidence` executar a linha rotulada isoladamente.

## KNW-002: combineAsVariants cria o conjunto com raio 5 nos cantos

- **Data:** 2026-12-05
- **Status:** válido
- **Tags:** figma, use_figma, combineAsVariants, raio, variáveis, loadAllPagesAsync
- **Conhecimento:** No conector MCP do Figma, `figma.combineAsVariants` cria o COMPONENT_SET com `cornerRadius` 5 nos quatro cantos, sem variável; a contagem de valores soltos acusa 4 por conjunto. Zere com `set.cornerRadius = 0` (ou ligue a `radius/*`) logo depois de combinar. O mesmo conector recusa `figma.loadAllPagesAsync`: leia com `await figma.setCurrentPageAsync(pagina)` e `pagina.findAll(...)` na página onde os componentes ficam.
- **Como foi descoberto:** SPEC-005, TASK-06: a primeira leitura dos 42 ícones deu `unbound: 4` nos 36 conjuntos; a leitura dos cantos mostrou `[5,5,5,5]`.
- **Validade:** Plugin API do Figma pelo conector MCP em dezembro de 2026; vale para os lotes de componentes da SPEC-005 (TASK-07, 08, 10, 11 e 12).
