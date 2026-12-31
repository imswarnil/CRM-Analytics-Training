---
title: Crie um histórico de snapshots com um nó Append
nav: Anexar e limpar
description: Rode a receita uma vez para criar o dataset de histórico, depois anexe cada cópia nova. Agende e apague linhas antigas antes de crescer demais.
lang: pt
section: recipes
number: 15
slug: how-to-build-a-snapshot-history
icon: layers
permalink: "/pt/recipes/how-to-build-a-snapshot-history/"
video: ZjndHJc6UHs
start: 317.2
end: 620.3
moments:
- at: 317
  label: Rode uma vez para criar o dataset
- at: 372
  label: Carregue o histórico como entrada
- at: 438
  label: Append, não join
- at: 488
  label: Faça os campos corresponderem
- at: 515
  label: Agende os snapshots
- at: 570
  label: Remova linhas antigas
questions:
- q: Por que você anexa os snapshots em vez de juntá-los com join?
  a: Cada snapshot é o mesmo conjunto de registros em outra data. Eles ficam um abaixo do outro como linhas novas. Um join os colocaria lado a lado como colunas.
- q: A receita de snapshot rodou duas vezes hoje. Qual é o efeito?
  a: As linhas de hoje estão duas vezes no histórico, então as somas dessa data dobram. Remova uma cópia e rode a receita só pelo agendamento.
- q: Como manter só um ano de histórico?
  a: Rode uma segunda receita agendada. Ela lê o histórico, filtra pela data do snapshot e salva o resultado com o mesmo nome de dataset.
links:
- title: 'Salesforce Blogger: boas práticas da plataforma de dados do CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
O dataset de histórico não pode ser entrada antes de existir. Então você cria isso em duas rodadas.

**Primeira rodada.** Leia a origem, adicione a data do snapshot e grave em um dataset novo. Execute uma vez.

**Segunda rodada.** Edite a mesma receita:

1. Adicione o novo dataset de histórico como segunda entrada.
2. Ligue os dois com **Append**, não Join.
3. Confira se cada campo está embaixo do seu par.
4. Deixe o nome de saída como está, para linhas antigas e novas serem salvas juntas.
5. Salve, mas não execute. O dia de hoje já está lá.
6. Agende a partir de amanhã.

Com 500 linhas no primeiro dia e 400 no segundo, o histórico tem 900.

A quantidade de linhas é o risco. Filtre pela data do snapshot de vez em quando e mantenha, por exemplo, um ano.

Desde o vídeo, o nó Output ganhou uma opção chamada **Existing Dataset** que pode anexar linhas diretamente. Uma execução dupla ainda gera duplicadas.
