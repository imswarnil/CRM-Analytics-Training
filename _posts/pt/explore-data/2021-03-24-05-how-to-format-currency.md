---
title: Formate moeda e ache os nomes de API em uma lente
nav: Moeda e nomes de API
description: Dê a uma medida um símbolo de moeda com um formato personalizado, aplique ao dataset todo e veja por que o SAQL ainda precisa dos nomes de API.
lang: pt
section: explore-data
number: 5
slug: how-to-format-currency
icon: euro
permalink: "/pt/explore-data/how-to-format-currency/"
video: G3NLtd5A1VM
start: 736.6
end: 889.7
moments:
- at: 736
  label: Abra o formato de número
- at: 755
  label: Digite seu próprio símbolo
- at: 804
  label: Salve para todos
- at: 833
  label: Confira o resultado
- at: 861
  label: O SAQL mantém os nomes de API
questions:
- q: Você renomeou um campo, mas sua consulta SAQL com o nome novo falha. Por quê?
  a: O rótulo mudou, não o nome de API. O SAQL usa o nome de API, por exemplo 'AccountId.Name', não importa o que o rótulo diga.
- q: Um formato em euro converte os valores para euros?
  a: Não. Ele só muda como o número aparece. Para converter, calcule o valor na receita ou use os campos de moeda convertida do Salesforce.
snippets:
- title: Use nomes de API, não rótulos
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'sum_Amount';
---
Um valor sem símbolo de moeda deixa as pessoas adivinhando. Resolva uma vez para o dataset:

1. Abra **Fields** na lente e selecione a medida, aqui Amount.
2. Escolha um formato de número. Vários estilos de moeda já vêm prontos.
3. Se o seu faltar, comece um formato personalizado e cole o símbolo que precisa, como €.
4. Salve e confirme que a mudança vale em todo lugar.

Atualize a página e olhe a soma do valor. Se você não salvou a lente, abra o dataset de novo; o formato continua lá, porque pertence ao dataset.

Um formato é só uma configuração de exibição. Ele coloca um sinal de euro na frente do número, mas não converte nada. Se os dados estão em dólares, o gráfico agora está errado.

Rótulos novos não mudam os nomes dos campos. No SAQL, o nome da conta continua sendo `AccountId.Name`, mesmo que todos os gráficos digam "Account Name". Quando uma consulta não encontrar um campo, confira se você usou o nome de API.
