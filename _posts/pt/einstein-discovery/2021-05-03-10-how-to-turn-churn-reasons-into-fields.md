---
title: Transforme motivos de churn em campos do dataset
nav: Motivos em campos
description: Com o exemplo de uma operadora, vá de grupos de clientes a motivos de churn e a campos como tempo desde o último celular. Isso é feature engineering.
lang: pt
section: einstein-discovery
number: 10
slug: how-to-turn-churn-reasons-into-fields
icon: smartphone
permalink: "/pt/einstein-discovery/how-to-turn-churn-reasons-into-fields/"
video: 8j8znCSR_SU
start: 764.4
end: 1107.6
moments:
- at: 764
  label: Churn em uma operadora de telefonia
- at: 786
  label: Quatro grupos de clientes
- at: 826
  label: Por que os grupos importam
- at: 851
  label: Motivos em cada grupo
- at: 929
  label: Transforme motivos em métricas
- at: 1056
  label: A habilidade que faz a diferença
questions:
- q: O que é feature engineering? Dê um exemplo.
  a: Criar campos de entrada novos a partir dos dados que você tem. Por exemplo, transformar a data da última troca de celular no número de meses desde essa troca.
- q: O negócio fala de grupos de clientes que não estão nos seus dados. O que você faz?
  a: Veja se uma regra pode criá-los, como idade ou tipo de plano. Combine a regra com o negócio, adicione o campo em uma receita e teste se ele melhora o modelo.
---
Uma operadora quer saber por que os assinantes saem. Não comece pela tabela. Comece pelas pessoas e trabalhe em três passos.

1. **Grupos.** O negócio pensa em adolescentes, clientes mais velhos, famílias e usuários corporativos.
2. **Motivos.** Cada grupo sai por seus motivos. Adolescentes querem o celular mais novo ou têm amigos em outra rede. Clientes mais velhos podem achar difícil trocar de celular. Famílias procuram um bom pacote.
3. **Campos.** Transforme cada motivo em algo que dê para medir. "Quer o celular mais novo" vira o tempo desde a última troca de aparelho. "Amigos em outra rede" vira o número de ligações para outras redes.

O passo 3 é o que as pessoas chamam de feature engineering. Esses campos normalmente ainda não estão nos seus dados.

Você não vai acertar a lista completa de primeira, e tudo bem. Rode uma primeira versão e adicione campos depois. O que não funciona é carregar toda coluna que você tem e torcer para o modelo achar um motivo que ninguém registrou.
