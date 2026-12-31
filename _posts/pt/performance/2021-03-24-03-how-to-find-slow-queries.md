---
title: Ache consultas lentas com o Dashboard Inspector
description: Abra o Dashboard Inspector para ver quanto cada consulta demora e achar a mais lenta. Prepare arquivos grandes e chaves de junção e teste com volume real.
lang: pt
section: performance
number: 3
slug: how-to-find-slow-queries
nav: Dashboard Inspector
icon: scan-search
permalink: "/pt/performance/how-to-find-slow-queries/"
video: 7GnANeEAS60
start: 270.6
end: 366.2
moments:
- at: 270
  label: Ordene arquivos grandes antes do envio
- at: 287
  label: Substitua chaves compostas
- at: 305
  label: Teste com um dataset grande
- at: 319
  label: Abra o Dashboard Inspector
- at: 337
  label: Ache a consulta mais lenta
questions:
- q: O que o Dashboard Inspector mostra?
  a: As consultas que rodaram no dashboard e o tempo que cada uma levou. Ele ajuda a decidir qual consulta corrigir primeiro.
- q: Como você junta dois datasets que correspondem por dois campos?
  a: Você pode usar os dois campos como chaves, mas em dados grandes é melhor combiná-los em um campo de texto de cada lado e juntar por ele.
snippets:
- title: Uma chave a partir de dois campos
  lang: saql
  code: '''AccountId'' + "-" + ''ProductCode''

    '
---
Não adivinhe qual gráfico é lento. O Dashboard Inspector diz.

1. Abra o dashboard no modo de visualização.
2. Abra o menu e escolha Dashboard Inspector.
3. Veja a lista de consultas e o tempo de cada uma.
4. Comece pelo número maior. Simplifique essa consulta ou leve o trabalho dela para a receita.
5. Recarregue e compare.

Corrija uma consulta de cada vez, ou você não vai saber qual mudança ajudou. Se o dashboard tiver páginas, confira cada página, porque você só vê a que está aberta. Hoje o inspector também tem uma verificação de desempenho que lista conselhos.

Mais três dicas para dados grandes:

- **Arquivos grandes:** ordene as linhas pelos campos que as pessoas mais filtram, como região, país ou data, antes de enviar.
- **Junções por vários campos:** crie um campo de chave nos dois lados e junte por ele.
- **Teste cedo com muitas linhas.** Se o primeiro teste grande for na produção, quem vai achar o problema são seus usuários.
