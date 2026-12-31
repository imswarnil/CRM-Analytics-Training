---
title: 'Compare versões: uma mudança boa e uma ruim'
nav: Comparar mudanças
description: Remover outliers baixou o erro médio de 129 para 85. Remover a cidade subiu para 164. Veja como testar uma mudança por vez e voltar atrás.
lang: pt
section: stories
number: 18
slug: how-to-compare-model-versions
icon: git-compare
permalink: "/pt/stories/how-to-compare-model-versions/"
video: N1Z7GYS16Ug
start: 1852.0
end: 2075.7
moments:
- at: 1852
  label: A versão sem outliers
- at: 1878
  label: R² e MAE caem
- at: 1934
  label: Nem todo alerta está certo
- at: 1987
  label: Vendas grandes pedem modelo próprio
- at: 2031
  label: 'Sem a cidade: muito pior'
- at: 2048
  label: Volte a uma versão antiga
questions:
- q: Por que mudar só uma configuração entre duas versões de um modelo?
  a: Se você mudar duas coisas e a qualidade se mexer, não sabe qual causou. Uma mudança por versão dá uma resposta clara.
- q: O que você deve anotar em cada versão de um modelo?
  a: O que mudou, por quê, o número de linhas e as métricas principais. Sem notas, uma lista de versões é difícil de usar um mês depois.
---
Dois alertas, dois testes, dois resultados diferentes.

**Teste 1: nenhuma linha acima de 1.100.** Perde-se só uma pequena parte das linhas. O R² cai um pouco, mas o MAE cai de 129 para 85. O R² menor é mais honesto, porque os valores extremos não o ajudam mais. Essa mudança vale manter.

**Teste 2: sem a coluna de cidade.** A ferramenta tinha avisado que a cidade é um preditor forte. Sem ela, o R² cai muito e o MAE sobe para 164. A cidade era um motivo real, não um vazamento. Essa mudança sai.

Você pode voltar no histórico de versões ou apagar a versão ruim.

Lembre o que o primeiro teste significa para os usuários. O modelo agora só conhece vendas até 1.100. Para as maiores, você precisa de um segundo modelo.

Espere muitas rodadas assim. Mude uma coisa, rode, compare, decida. Os alertas dizem o que testar, e as métricas dizem se ajudou.
