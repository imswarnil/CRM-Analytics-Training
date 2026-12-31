---
title: Calcule a idade da oportunidade em uma receita
nav: Idade da oportunidade
description: Conte os dias entre duas datas com o botão Date Difference ou datediff, e use um case para medir os negócios abertos até hoje.
lang: pt
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/pt/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1120
end: 1428
moments:
- at: 1120
  label: Quanto tempo o negócio ficou aberto
- at: 1146
  label: Use Date Difference sem código
- at: 1197
  label: Corrija um resultado negativo
- at: 1246
  label: Escreva o mesmo como fórmula
- at: 1287
  label: Um case para negócios ainda abertos
- at: 1364
  label: Tipo de saída e valor padrão
questions:
- q: Em que ordem você passa as datas ao datediff em uma receita?
  a: A data final primeiro, depois a inicial. Se trocar, vêm números negativos.
- q: Por que verificar se a data de fechamento está vazia não basta para achar oportunidades abertas?
  a: O Salesforce exige data de fechamento em toda oportunidade, então negócios abertos têm uma data prevista. Use IsClosed para saber se o negócio acabou.
snippets:
- title: Idade em dias, negócios abertos contam até agora
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
links:
- title: 'Salesforce Blogger: desvendando datas em receitas'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
A idade é o número de dias da data de criação até a data de fechamento.

**Sem código.** Selecione a data de criação, abra o menu de fórmula e escolha **Date Difference**. Escolha a data de fechamento como fim. Se o resultado for negativo, você começou pela data errada.

**Com fórmula.** O `datediff` recebe a data final primeiro e a inicial depois. Você precisa desta versão quando a regra tem condições.

Um negócio aberto precisa de uma: conte até hoje e use a data de fechamento só nos negócios finalizados. Um `case` faz isso. O vídeo testa se a data de fechamento está vazia. Em oportunidades padrão nunca está, porque o Salesforce a preenche com a data prevista. Teste a flag de fechado, como no trecho de código.

Defina a saída como número sem decimais. Deixe o valor padrão vazio se quiser que datas faltando continuem visíveis. Um zero parece um negócio fechado no primeiro dia.

Faça isso na receita, e todos os dashboards mostram a mesma idade.
