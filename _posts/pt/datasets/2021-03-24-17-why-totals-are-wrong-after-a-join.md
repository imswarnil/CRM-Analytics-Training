---
title: Por que datasets com join mostram totais errados
nav: Totais errados com join
description: Linhas unidas repetem valores, então uma soma simples os dobra. Veja o erro em uma lente e aprenda a obter o total certo de novo.
lang: pt
section: datasets
number: 17
slug: why-totals-are-wrong-after-a-join
icon: copy-x
permalink: "/pt/datasets/why-totals-are-wrong-after-a-join/"
video: y75FIZalPHU
start: 1630.2
end: 1951.4
moments:
- at: 1630
  label: O argumento a favor dos lookups
- at: 1717
  label: Frank explora um dataset limpo
- at: 1756
  label: A mesma pergunta, número errado
- at: 1793
  label: Os dois datasets lado a lado
- at: 1866
  label: Agrupe por oportunidade, use a média
- at: 1905
  label: Uma compare table no lugar
questions:
- q: A receita no dashboard está maior que no Salesforce. Qual é uma causa provável?
  a: Linhas repetidas depois de um join. Compare a contagem de linhas com a contagem única de IDs de oportunidade e corrija a granularidade na receita ou remova as duplicadas na consulta.
- q: Como somar um valor corretamente quando as linhas se repetem?
  a: Primeiro reduza os dados a uma linha por oportunidade, pegando a média ou o máximo do valor, depois some esses valores. Melhor ainda, use um dataset com uma linha por oportunidade.
snippets:
- title: Contar o valor de cada oportunidade uma vez
  lang: saql
  code: |
    q = load "Opps_With_Cases";
    q = group q by ('AccountId', 'OppId');
    q = foreach q generate 'AccountId' as 'AccountId', 'OppId' as 'OppId', avg('Amount') as 'Amount';
    q = group q by 'AccountId';
    q = foreach q generate 'AccountId' as 'AccountId', sum('Amount') as 'Amount';
---
Pense em Frank, um usuário de vendas que explora dados sozinho. Em um dataset com uma linha por oportunidade, ele agrupa por conta, soma o valor e lê 1.500 na conta 1. Está certo: 500 mais 1.000.

Dê a ele o dataset que junta oportunidades com casos, e os mesmos cliques mostram 3.000. Cada oportunidade está guardada duas vezes, porque a conta tem dois casos. Nenhum aviso aparece, e Frank não tem motivo para duvidar do número.

Para consertar em uma lente, ele precisa agrupar por conta e por oportunidade e pegar a média do valor em vez da soma. Assim cada oportunidade fica certa, mas ele ainda precisa somá-las. Uma compare table ou SAQL termina o serviço. A maioria dos usuários não chega tão longe.

Por isso os datasets base devem usar lookups. Perguntas simples passam a ter respostas simples e corretas.

Teste um dataset novo do jeito que Frank faria: uma soma, um grupo, comparados com um relatório do Salesforce. Se forem diferentes, procure linhas repetidas.
