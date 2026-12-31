---
title: Campo de previsão, estado terminal e variáveis acionáveis
nav: Campo e estado final
description: 'Os últimos passos do assistente: guarde a pontuação em um campo, diga quando o registro acaba, defina segmentos e os campos que o usuário muda.'
lang: pt
section: deploy-predictions
number: 9
slug: how-to-set-field-and-terminal-state
icon: flag
permalink: "/pt/deploy-predictions/how-to-set-field-and-terminal-state/"
video: yS1hQtdjGr4
start: 1702.1
end: 1917.0
moments:
- at: 1702
  label: Crie um campo para a pontuação
- at: 1746
  label: Diga quando um registro está finalizado
- at: 1771
  label: 'Aqui: a quantidade está preenchida'
- at: 1795
  label: 'Para negócios: fechado'
- at: 1819
  label: Um segmento para cada modelo
- at: 1857
  label: Campos que os usuários podem mudar
questions:
- q: Por que guardar a previsão em um campo se a página já a mostra?
  a: Relatórios, list views e automação precisam de um valor guardado. Você também precisa dele para comparar a previsão com o resultado real depois.
- q: Que estado terminal você definiria para uma previsão de tempo de resolução de casos?
  a: O caso está fechado. A partir daí o tempo real é conhecido, então não há o que prever e os dois valores podem ser comparados.
---
Restam quatro escolhas no assistente.

**O campo de previsão.** É um campo personalizado no objeto que guarda a pontuação. Dê um nome que os usuários entendam, como Predicted Quantity.

**O estado terminal.** Essa regra diz quando um registro está finalizado. Para Daily Sales: a quantidade é zero ou mais, então alguém já preencheu. Para uma oportunidade: está fechada. A partir daí não é preciso uma previsão nova, e a pontuação guardada pode ser comparada com o que aconteceu.

**Segmentos.** Com um modelo, você pula isso. Com dois, cada um ganha um filtro, para cada registro ir ao certo.

**Variáveis acionáveis.** Escolha os campos que o usuário pode influenciar. Um gerente pode mudar o desconto e a promoção, mas não pode mudar a loja para outra cidade. Se você escolher a cidade, o cartão dá conselhos bobos.

Revise as configurações e clique em **Deploy**. Os rótulos do assistente de hoje diferem um pouco do vídeo, então leia cada passo antes de clicar em Next.
