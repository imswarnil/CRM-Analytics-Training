---
title: Remova campos que causam viés em uma previsão
description: Mantenha a maioria dos campos, mas tire os preenchidos só depois do resultado. Um campo de multa por atraso deixaria o modelo perfeito na aparência e inútil.
lang: pt
section: prediction-builder
number: 4
slug: how-to-remove-hindsight-bias
nav: Campos e viés
icon: scale
permalink: "/pt/prediction-builder/how-to-remove-hindsight-bias/"
video: xnCiaQRCIX8
start: 391.4
end: 488.5
moments:
- at: 391
  label: Todos os campos são usados no começo
- at: 414
  label: Quando remover um campo
- at: 424
  label: Dados pessoais e viés indesejado
- at: 441
  label: O exemplo da multa por atraso
questions:
- q: O que é viés de retrospectiva (hindsight bias) em uma previsão?
  a: O modelo usa um campo preenchido só depois que o resultado é conhecido. Ele parece muito preciso nos registros antigos, mas falha nos novos, onde esse campo ainda está vazio.
- q: Como você percebe um campo que entrega a resposta?
  a: 'A qualidade é boa demais para ser verdade, ou um campo tem muito mais impacto que os outros. Pergunte quando esse campo recebe o valor: antes do resultado ou depois.'
- q: Basta remover um campo sensível como a idade?
  a: Não. Outro campo pode fazer o papel dele, por exemplo o código postal para renda ou origem. Confira campos relacionados também e veja os resultados para cada grupo.
links:
- title: 'Trailhead: detecte e evite viés em modelos'
  url: https://trailhead.salesforce.com/content/learn/modules/ethical-model-development-in-einstein-discovery-quick-look/use-einstein-discovery-to-detect-and-prevent-bias-in-models
---
No começo, todos os campos do objeto ficam selecionados. É um bom ponto de partida, porque muitas vezes você não sabe qual campo importa. Remova um campo só quando tiver um motivo. Há dois principais.

**Informação injusta ou privada.** Tire dados pessoais e campos que poderiam tratar um grupo de pessoas de forma injusta.

**Informação do futuro.** Esta é fácil de passar despercebida. O objeto de fatura tem um campo de multa por atraso. A multa só é adicionada depois que um pagamento atrasa. Então, em registros antigos, "tem multa" sempre significa "atrasou". O modelo acharia isso na hora e pareceria quase perfeito. Mas uma fatura nova ainda nunca tem multa, então a pontuação não valeria nada.

Para cada campo, faça uma pergunta: esse valor já existe no momento em que eu quero a previsão? Se não, tire.

Exemplos comuns são um motivo de fechamento, uma data de pagamento, uma nota de cancelamento ou um valor final que alguém preenche no fim.
