---
title: Agrupe valores de texto em buckets em uma receita
nav: Buckets de texto
description: Transforme true e false, ou qualquer lista de valores, em rótulos que as pessoas entendem. Inclui nulos, valores restantes e substituir a coluna.
lang: pt
section: recipes
number: 3
slug: how-to-bucket-text-values
icon: tags
permalink: "/pt/recipes/how-to-bucket-text-values/"
video: RwAjt3m4uBU
start: 341.7
end: 622.7
moments:
- at: 341
  label: Adicione um nó ou comece um ramo
- at: 391
  label: Transformações para uma coluna de texto
- at: 466
  label: Transforme true e false em Yes e No
- at: 506
  label: Valores que a prévia não mostra
- at: 544
  label: Nulos e valores restantes
- at: 569
  label: Manter ou substituir a coluna original
questions:
- q: Um valor falta na lista quando você cria um bucket. Ele falta nos dados?
  a: Nem sempre. A lista vem de uma amostra da prévia, então um valor raro pode não aparecer. Digite você mesmo, e a receita o usa nos dados completos.
- q: O que acontece com valores que você não colocou em nenhum bucket?
  a: Se não ligar a opção de valores restantes, essas linhas mantêm o valor original no campo novo. Ligue para dar a elas um rótulo como Other.
---
Valores brutos muitas vezes não são o que um usuário quer ler. Um bucket liga cada valor a um rótulo.

Clique no sinal de mais depois do join e adicione um nó **Transform**. Um nó colocado na linha muda tudo o que vem depois. Um ramo é um caminho separado, então o outro caminho fica como estava.

1. Selecione a coluna de texto na prévia. A barra de ferramentas mostra o que dá para fazer com texto.
2. Clique em **Bucket**. Ligue "true" a "Yes" e "false" a "No".
3. Dê um rótulo aos nulos, como "N/A".
4. Dê um rótulo aos valores restantes, como "Other".
5. Escolha se quer manter a coluna original e dê um nome ao campo novo.

A coluna nova aparece na ponta direita da prévia, não ao lado da original.

Os valores na tela vêm de uma amostra. Se você sabe que um valor existe, mas não o vê, digite. No dataset final, remova colunas que ninguém precisa, para os usuários nunca verem dois campos parecidos.
