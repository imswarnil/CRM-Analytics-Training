---
title: Leve dashboards para a produção com change sets
nav: Change sets
description: Change sets são o jeito simples de levar dashboards da sandbox para a produção. Veja o que a Metadata API deixa para você corrigir.
lang: pt
section: go-live
number: 1
slug: how-to-move-dashboards-with-change-sets
icon: package-open
permalink: "/pt/go-live/how-to-move-dashboards-with-change-sets/"
video: "-_XMAbPTbW4"
start: 15.2
end: 124.3
moments:
- at: 15
  label: Formas de mover seu trabalho
- at: 38
  label: Os Ids dos datasets são diferentes
- at: 78
  label: Leve junto o XMD do dataset
- at: 90
  label: A formatação condicional é separada
questions:
- q: Um dashboard funciona na sandbox e mostra erros depois que você copia o JSON para a produção. Por quê?
  a: O JSON pode guardar o Id do dataset da sandbox. A produção tem outro Id para o mesmo dataset, então é preciso trocar.
- q: Você implantou um dashboard e o dataflow dele, mas os gráficos estão vazios. O que falta fazer?
  a: Rodar a sincronização de dados e o dataflow ou a receita na produção. Uma implantação move definições, não as linhas de um dataset.
links:
- title: 'Salesforce Developers: considerações de empacotamento para XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Você criou um dashboard em uma sandbox e quer levá-lo para a produção. Há dois jeitos comuns.

**Change sets** são a escolha mais segura para a maioria das equipes. Você escolhe os recursos em Setup, envia e implanta na outra org. Veja as dependências antes de enviar, porque um dashboard não serve sem o dataset dele e o trabalho que o preenche.

**A Metadata API** ou o JSON copiado dão mais controle e mais coisas para corrigir à mão:

- O JSON do dashboard pode conter Ids de datasets. O Id na produção é diferente, então encontre e troque.
- O XMD do dataset, com rótulos, formatos e cores, também precisa ir junto.
- O XMD do próprio dashboard guarda a formatação condicional. Se você esquecer, o dashboard funciona, mas as cores somem.

Nenhum dos dois jeitos move dados. Depois da implantação, rode a sincronização e a receita ou o dataflow na produção.

Confira o predicado de segurança de cada dataset na produção antes de compartilhar o app.
