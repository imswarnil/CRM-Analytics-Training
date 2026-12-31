---
title: 'Use uma previsão em um registro: planeje, mude, salve'
nav: Usar no registro
description: Um gerente planeja óculos de sol para agosto, vê 497, muda a promoção e vê 903. Salvar o registro também grava a pontuação no campo dele.
lang: pt
section: deploy-predictions
number: 11
slug: how-to-use-one-on-a-record
icon: mouse-pointer-click
permalink: "/pt/deploy-predictions/how-to-use-one-on-a-record/"
video: yS1hQtdjGr4
start: 2110.3
end: 2254.9
moments:
- at: 2110
  label: O campo guardado ainda está vazio
- at: 2130
  label: Salve o registro para gravar a nota
- at: 2155
  label: 'Um exemplo melhor: uma venda futura'
- at: 2193
  label: Deixe a quantidade vazia
- at: 2205
  label: 497, com os motivos
- at: 2229
  label: Mude a promoção para display
questions:
- q: O cartão mostra uma pontuação, mas o campo de previsão do mesmo registro está vazio. Por quê?
  a: O cartão calcula a pontuação quando a página abre. O campo é gravado quando o registro é salvo ou quando um trabalho de pontuação roda, e nada disso aconteceu ainda.
- q: Por que um registro finalizado é um exemplo ruim para uma demonstração de previsões?
  a: O resultado dele já é conhecido, então não há o que decidir. Use um registro aberto ou novo, em que uma mudança ainda afete o resultado.
---
Em um registro antigo, o cartão mostra 221. A quantidade real é 120, então este modelo não é muito exato. O campo de previsão ainda está vazio nesse momento. Abra o registro para edição e salve, mesmo sem mudança, e 221 é gravado no campo.

Mas uma venda antiga não é o uso real. Este é:

1. Um gerente em Boston cria um registro para o próximo agosto: óculos de sol, um desconto pequeno, sem promoção. A quantidade fica vazia.
2. O cartão prevê 497 e mostra os motivos. Boston e agosto ajudam.
3. Ele sugere outra promoção, display.
4. O gerente muda a promoção e salva. A previsão agora é 903, e o campo guarda o mesmo número.

Assim o usuário recebe um número, um motivo e algo a fazer, tudo na página onde o trabalho acontece.

Diga aos usuários que é uma estimativa. O modelo aprendeu com vendas passadas, e a promoção pode não funcionar tão bem na próxima vez.
