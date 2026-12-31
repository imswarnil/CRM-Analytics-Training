---
title: Adicione previsões a um dataset com um dataflow
nav: Pontuar um dataset
description: Carregue o dataset, adicione o nó de previsão, registre o resultado e execute. Hoje uma receita faz o mesmo e soma motivos e melhorias.
lang: pt
section: deploy-predictions
number: 15
slug: how-to-score-a-dataset
icon: table-properties
permalink: "/pt/deploy-predictions/how-to-score-a-dataset/"
video: rrJG90wzjqw
start: 318.9
end: 569.2
moments:
- at: 318
  label: Um dataflow só para pontuar
- at: 369
  label: Carregue o dataset, adicione o nó
- at: 413
  label: Previsão e coluna nova
- at: 453
  label: Use dados atuais, não os de treino
- at: 467
  label: Registre o dataset pontuado
- at: 547
  label: Salvar não é o mesmo que executar
questions:
- q: O que uma receita adiciona a um dataset que um dataflow não adiciona, quando ambos usam uma previsão?
  a: Os dois adicionam a previsão. Uma receita também pode adicionar os principais motivos e as melhorias sugeridas como colunas.
- q: Por que você não deve pontuar o dataset em que o modelo foi treinado?
  a: Esses resultados já são conhecidos, e o dataset pode ser atualizado só uma vez por mês. Os usuários precisam de pontuações para registros abertos com dados atuais.
links:
- title: Crie aplicações inteligentes com o nó Predict em receitas
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
O dataflow tem três nós.

1. **Carregar.** Um nó edgemart lê um dataset que já existe.
2. **Prever.** O nó de previsão pega esses dados, usa a previsão sem objeto e grava o resultado em uma coluna nova, como predicted_dailyQTY.
3. **Registrar.** O último nó salva um dataset novo, por exemplo DailySales_Scored.

Atualize o dataflow e depois execute. No vídeo, o apresentador espera um resultado que nunca chega, porque só tinha salvo. Confira o trabalho no monitor.

Escolha também a entrada certa. A demonstração carrega os dados de treino para ser mais curta. Na vida real, você carrega o dataset atual por trás dos seus dashboards e roda o trabalho sempre que esses dados mudam.

Um dataflow devolve só a previsão. Em um projeto novo, use uma receita com o nó **Discovery Predict**. Ele também pode guardar os principais motivos e melhorias, para um dashboard dizer por que um negócio tem pontuação baixa.
