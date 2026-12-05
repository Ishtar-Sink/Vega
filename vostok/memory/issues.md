---
type: issue
title: "Problemas"
description: "Problemas já encontrados no projeto, com causa e solução. Consulte ao encontrar um erro, antes da primeira tentativa de correção."
updated_at: 2026-12-05T11:59:13Z
---

# Problemas

Problemas já encontrados no projeto, com causa e solução. Consulte ao encontrar um erro, antes da primeira tentativa de correção.

Entradas criadas por `vostok memory add` e consultadas por `vostok memory search`. Não carregue este arquivo inteiro.

## ISS-001: Comando rotulado de várias linhas quebra no vostok task check

- **Data:** 2026-12-05
- **Status:** resolvido
- **Tags:** harness, verificacao, vostok-task-check, bash, node
- **Categoria:** harness
- **Assinatura:** bash: -c: line 38: syntax error: unexpected end of file
- **Ambiente:** vostok 0.5.4, Linux (WSL2), bash
- **Causa:** O `vostok task check` (e o finish) envolve em `{ ...; } 2>&1 | tee <evidência>` só a primeira linha depois do rótulo `# evidência:`. Um comando de várias linhas, como `node --input-type=module -e '` com o script nas linhas seguintes, fica com a aspa aberta.
- **Solução:** Definir o comando de várias linhas numa função antes do rótulo (`verificar() { node ... -e '...' }`) e, logo depois de `# evidência: <arquivo>`, chamar a função numa linha só. Vale para todas as tarefas da SPEC-005 com `node -e` de várias linhas.
