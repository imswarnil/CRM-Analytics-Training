---
title: "Configurações do Analytics no Salesforce"
description: "Encontre as configurações do Analytics na Configuração do Salesforce, ative ou desative recursos e teste os recursos beta em um sandbox antes da produção."
lang: pt
section: crm-analytics-setup
number: 5
slug: analytics-settings
nav: "Ajustes do Analytics"
icon: settings
permalink: /pt/crm-analytics-setup/analytics-settings/
video: "0UrasqsdHXU"
start: 312
end: 366
moments:
  - at: 312
    label: "Abra as configurações do Analytics"
  - at: 326
    label: "Ative ou desative recursos"
  - at: 342
    label: "Teste recursos beta em um sandbox"
questions:
  - q: "Como você ativa o CRM Analytics em uma org?"
    a: "Na Configuração, busque Analytics, abra Getting Started e ative o CRM Analytics. Depois atribua licenças e conjuntos de permissões aos usuários."
  - q: "Por que testar as configurações do Analytics primeiro em um sandbox?"
    a: "Algumas configurações ativam recursos beta ou mudam a forma de carregar os dados. Um sandbox mostra o efeito antes que usuários e dashboards reais dependam disso."
---
A última parte da primeira configuração é a página de configurações do Analytics. Na Configuração do Salesforce, busque Analytics e abra Settings. Você verá uma lista de recursos com caixas de seleção.

Essas escolhas valem para uma única org. O que você ativa em um sandbox não se ativa sozinho em produção, então anote cada mudança e repita lá de propósito.

Percorra a lista uma vez no início de um projeto:

1. Leia o que cada opção faz.
2. Deixe desligado o que o projeto não precisa. As conexões de saída, por exemplo, enviam dados para fora do sistema, então alguém precisa decidir que elas são desejadas.
3. Teste os recursos beta primeiro em um sandbox. No primeiro semestre de 2021, escrever consultas em SQL era um deles.

Os recursos e os rótulos beta mudaram desde a gravação, então leia a sua própria página, não a do vídeo. Se faltar na sua org um menu ou conector que você viu em um tutorial, esta página é um bom lugar para procurar.
