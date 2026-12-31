---
title: Mostre o nome do usuário logado em um dashboard
description: Consulte o objeto User da pessoa que olha o dashboard e mostre o nome em um widget de texto com um binding de result. Sem nenhum clique.
lang: pt
section: bindings
number: 29
slug: how-to-show-the-user-name
nav: Saudar o usuário
icon: user-check
permalink: "/pt/bindings/how-to-show-the-user-name/"
video: "-PB3oVmmQy8"
start: 1555.0
end: 1974.7
moments:
- at: 1555
  label: 'O plano: um usuário, um texto'
- at: 1625
  label: Adicione o widget de texto
- at: 1653
  label: Crie uma consulta Salesforce Direct
- at: 1739
  label: Filtre pelo usuário logado
- at: 1855
  label: Abra o texto no editor
- at: 1893
  label: Faça o binding do nome
questions:
- q: Com o acesso de quem roda uma consulta direta no objeto User?
  a: Com o acesso da pessoa que está vendo o dashboard, não do Integration User. Quem não tem acesso a um campo não vê o valor.
- q: Por que a saudação usa .result e não .selection?
  a: Ninguém clica na consulta do usuário. Ela roda quando o dashboard abre e devolve uma linha, então o binding pega o nome do result.
- q: Por que não colocar aspas extras em um binding em um widget de texto?
  a: Ele é colocado dentro de um texto que já tem aspas. Aspas extras quebrariam o JSON ou apareceriam na página.
snippets:
- title: A consulta direta de um usuário
  lang: text
  code: |
    SELECT Id, Name, Username
    FROM User
    WHERE Id = '!{User.Id}'
- title: O widget de texto
  lang: json
  code: '"text": "Hi {{cell(User_Details_1.result, 0, \"Name\").asString()}}, here are your KPIs"

    '
---
"Oi Maria, aqui estão seus KPIs" é um detalhe pequeno de que as pessoas gostam, e é um bom primeiro binding de result.

1. Crie uma consulta e escolha **Salesforce Direct** com o objeto User. É uma consulta ao vivo, não um dataset.
2. Mude para uma values table e mantenha só ID, nome e username.
3. Abra o modo de consulta e adicione uma condição no ID. O marcador com ponto de exclamação representa o usuário logado.
4. Rode. Você deve ter uma linha, você mesmo.
5. Adicione um widget de texto, selecione-o e abra o editor avançado.
6. Crie uma interaction na consulta do usuário: cell, linha 0, o campo de nome, result, string.
7. Cole no texto, entre as palavras.

Teste com um segundo usuário antes de compartilhar. Você vai ver se o nome muda e se ele tem acesso aos campos.

Você pode usar a mesma consulta em um filtro, por exemplo para abrir o dashboard com o país do próprio usuário.
