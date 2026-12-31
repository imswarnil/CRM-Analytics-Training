---
title: 'Depois do primeiro modelo: atualizar e código R'
nav: Atualizar e exportar
description: O que acontece quando o dataset muda, como levar o código do modelo para R e como cientistas de dados trazem o próprio modelo ao Salesforce.
lang: pt
section: stories
number: 19
slug: what-to-do-after-the-first-model
icon: refresh-cw
permalink: "/pt/stories/what-to-do-after-the-first-model/"
video: N1Z7GYS16Ug
start: 2075.5
end: 2204.0
moments:
- at: 2075
  label: O dataset mudou
- at: 2115
  label: Pratique com dados que você conhece
- at: 2141
  label: Modelos de sim ou não são mais difíceis
- at: 2157
  label: Copie o código R
- at: 2170
  label: Traga seu próprio modelo
questions:
- q: Dá para usar no Salesforce um modelo treinado em Python?
  a: Sim. Um modelo feito com uma ferramenta compatível, como TensorFlow ou scikit-learn, pode ser enviado no Model Manager e implantado. Confira antes as versões suportadas.
- q: O dataset ganha linhas novas todo dia. O modelo aprende com elas sozinho?
  a: Não só porque o dataset mudou. O modelo mantém o que aprendeu até ser treinado de novo, por você ou por uma atualização agendada no Model Manager.
links:
- title: 'Trailhead: implante um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Um modelo é um retrato dos dados no dia em que você o treinou. Quando você o abre uma semana depois, uma mensagem pode dizer que o dataset mudou. Atualize e compare as métricas como em qualquer versão nova.

Para um modelo implantado, você também pode configurar atualizações automáticas no Model Manager.

Duas opções são úteis se você trabalha com cientistas de dados:

- **Copie o código do modelo.** A tela do vídeo oferece código R. Um colega pode rodá-lo em outro lugar e conferir o resultado.
- **Use o modelo deles.** Em 2021 isso era beta. Hoje você pode enviar um modelo feito com TensorFlow ou scikit-learn e implantá-lo como um dos seus.

O melhor próximo passo é praticar. Pegue um dataset do seu trabalho e gaste a maior parte do tempo nos gráficos que explicam por que um grupo é melhor ou pior. Se seu resultado for sim ou não, reserve tempo extra, porque você também precisa escolher um limiar.
