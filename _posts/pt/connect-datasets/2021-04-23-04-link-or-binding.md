---
title: Link para um dashboard ou um binding?
description: O Connect Data Sources falha quando um campo existe em só um dataset. Ligue a um segundo dashboard para o detalhe, ou escreva um binding se precisar ficar.
lang: pt
section: connect-datasets
number: 4
slug: link-or-binding
nav: Link ou binding
icon: git-branch
permalink: "/pt/connect-datasets/link-or-binding/"
video: ohWr_sTvH3c
start: 511.9
end: 674.7
moments:
- at: 511
  label: Quando as conexões não bastam
- at: 528
  label: Pergunte sobre o que é o dashboard
- at: 541
  label: Adicione um link para um dashboard de produtos
- at: 576
  label: O campo precisa estar nos dois datasets
- at: 603
  label: Bindings são o caminho avançado
- at: 642
  label: Qual dashboard responde à pergunta
questions:
- q: Quando você usa um binding em vez do Connect Data Sources?
  a: 'Quando a interação é mais que ligar o mesmo campo em dois datasets. Exemplos: mudar um agrupamento ou uma medida, ou usar o resultado de uma consulta como filtro em outra.'
- q: Por que um clique em família de produtos não filtra um gráfico de oportunidades por uma conexão?
  a: A família de produtos pertence às linhas de produto, não à oportunidade. O dataset de oportunidades não tem esse campo, então não há o que ligar.
- q: Qual é o custo de usar muitos bindings?
  a: Eles ficam no código do dashboard, então um administrador não vê nem muda com facilidade, e uma consulta renomeada pode quebrá-los. Use uma configuração padrão ou um link quando resolver.
snippets:
- title: Filtrar uma consulta pela seleção de outra
  lang: saql
  code: |
    q = load "OpportunityProducts";
    q = filter q by {{column(Industry_1.selection, ["Industry"]).asEquality("Account.Industry")}};
    q = group q by 'Product_Family';
    q = foreach q generate 'Product_Family' as 'Product_Family', sum('TotalPrice') as 'Total';
    q = order q by 'Total' desc;
---
As conexões até agora vão em um só sentido: você escolhe um campo da oportunidade e os produtos acompanham. Depois um usuário quer o contrário, clicar em uma família de produtos e filtrar todo o resto. O **Connect Data Sources** não consegue fazer isso, porque o dataset de oportunidades não tem família de produtos. Produtos são um nível mais detalhado que oportunidades.

Você tem duas escolhas.

**Ligar a outro dashboard.** Adicione um widget de link chamado Go to products e aponte para um dashboard criado sobre o dataset de produtos. Esse dataset também tem o setor, o estado e os nomes, então todos os gráficos dele se filtram. Um administrador consegue manter isso sem código.

**Escrever um binding.** Um binding passa uma seleção ou um resultado de uma consulta para outra. Ele dá conta do trabalho, mas alguém precisa entender e manter.

Pergunte sobre o que é o dashboard. Se a pergunta começa por um produto, o lugar dela é no dashboard de produtos. Escolha primeiro o link, e use um binding só quando os usuários realmente precisam ficar em uma única página.
