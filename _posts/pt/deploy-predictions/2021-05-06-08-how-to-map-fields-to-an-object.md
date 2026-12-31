---
title: Implante um modelo em um objeto e mapeie os campos
nav: Objeto e campos
description: Comece a implantação, escolha o objeto e ligue cada coluna do modelo a um campo. Se um valor não está no objeto, leia de outro dataset.
lang: pt
section: deploy-predictions
number: 8
slug: how-to-map-fields-to-an-object
icon: cable
permalink: "/pt/deploy-predictions/how-to-map-fields-to-an-object/"
video: yS1hQtdjGr4
start: 1544.3
end: 1702.3
moments:
- at: 1544
  label: Dê um nome à previsão nova
- at: 1595
  label: Ligue colunas a campos
- at: 1621
  label: Um valor que o objeto não tem
- at: 1659
  label: O que falta na hora de pontuar
- at: 1672
  label: Leia de um segundo dataset
- at: 1696
  label: Exemplos de vendas e atendimento
questions:
- q: O modelo usa o número de casos abertos, mas a oportunidade não tem esse campo. Como pontuar mesmo assim?
  a: Mantenha um pequeno dataset com o número de casos por conta e conecte-o no mapeamento de campos por uma chave em comum. Outro jeito é guardar o número em um campo do objeto.
- q: Por que o mapeamento de campos às vezes se preenche sozinho?
  a: Os nomes das colunas do modelo batem com os nomes dos campos do objeto. Mesmo assim, confira cada par, porque um nome parecido pode guardar dados diferentes.
links:
- title: 'Trailhead: implante um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Clique em **Deploy Model** (implantar modelo) e siga o assistente.

1. **Dê um nome à previsão.** Você vai escolhê-la em uma lista depois, então deixe o nome claro.
2. **Escolha o objeto.** Aqui é Daily Sales. Há também uma opção sem objeto, para datasets e a API.
3. **Mapeie os campos.** Cada coluna do modelo precisa de um campo no objeto. Se os nomes baterem, o assistente faz para você.

O passo 3 pode trazer uma surpresa. Suponha que você treinou com a temperatura de cada dia, tirada de um arquivo de clima. O objeto Daily Sales não tem temperatura. Quando um registro novo é pontuado, o modelo não recebe nada nessa coluna, e o resultado piora.

A solução é um segundo dataset com os valores que faltam. Você diz ao assistente qual campo liga os dois, por exemplo um ID em comum, e ele lê a temperatura de lá. Atualize esse dataset com frequência.

Casos típicos são o número de atividades de uma oportunidade ou o número de casos de suporte de um cliente.
