---
title: 'Instrução case em receita: diferença de datas com datas vazias'
nav: Fórmula com case
description: Escreva datediff como fórmula personalizada, use um case para contar até hoje sem data de fechamento e defina o tipo de saída e o valor padrão.
lang: pt
section: recipes
number: 7
slug: how-to-write-a-case-statement-in-a-recipe
icon: split
permalink: "/pt/recipes/how-to-write-a-case-statement-in-a-recipe/"
video: RwAjt3m4uBU
start: 1241.6
end: 1427.8
moments:
- at: 1241
  label: Escreva datediff como fórmula
- at: 1274
  label: Um case para data de fechamento vazia
- at: 1341
  label: O ramo else
- at: 1371
  label: Tipo de saída e valor padrão
questions:
- q: Em que ordem você informa as datas ao datediff em uma receita?
  a: A data final primeiro, depois a inicial. Se trocar, vêm números negativos.
- q: Por que testar uma data de fechamento vazia não basta para achar oportunidades abertas?
  a: O Salesforce exige data de fechamento em toda oportunidade, então negócios abertos têm uma data prevista. Use IsClosed para saber se o negócio acabou.
snippets:
- title: Idade em dias, negócios abertos contam até agora
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
---
Uma fórmula personalizada permite adicionar condições que a opção Date Difference não tem.

O `datediff` recebe a data final primeiro e a inicial depois. `now()` é hoje. Um `case` escolhe qual data final usar:

1. Abra **Custom Formula** em uma transformação.
2. Escreva `case when` a data de fechamento for null, então os dias da data de criação até `now()`.
3. Em `else`, pegue os dias da data de criação até a data de fechamento.
4. Defina o tipo de saída como número. Você não precisa de decimais.
5. Dê um nome ao campo e clique em Apply.

**Valor padrão.** Deixe vazio se valores faltando devem continuar visíveis. Um zero parece um negócio fechado no primeiro dia.

**O que pode dar errado.** Em oportunidades padrão a data de fechamento nunca está vazia, porque guarda a data prevista. Teste a flag de fechado, como no trecho de código.
