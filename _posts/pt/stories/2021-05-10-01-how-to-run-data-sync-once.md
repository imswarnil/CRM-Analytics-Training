---
title: Sincronize os dados antes do primeiro exercício do Einstein
nav: Sincronizar uma vez
description: Em uma org de prática, rode a sincronização uma vez no Data Manager para o objeto Daily Sales ter dados no CRM Analytics antes de criar um dataset dele.
lang: pt
section: stories
number: 1
slug: how-to-run-data-sync-once
icon: refresh-cw
permalink: "/pt/stories/how-to-run-data-sync-once/"
video: yys0c9zPyj4
start: 86.1
end: 181.0
moments:
- at: 86
  label: Um passo para orgs de prática
- at: 104
  label: Faça login e abra o Analytics Studio
- at: 123
  label: Abra o Data Manager
- at: 140
  label: Confira o objeto Daily Sales
- at: 154
  label: Rode a sincronização agora
questions:
- q: O que uma sincronização de dados faz no CRM Analytics?
  a: Ela copia dados de objetos do Salesforce para o CRM Analytics. Depois as receitas e os dataflows podem usar a cópia sincronizada.
- q: Um objeto está na conexão, mas não tem dados no CRM Analytics. O que você confere?
  a: Confira se a sincronização já rodou para ele. Se não, rode a conexão e espere o trabalho terminar.
---
Este passo importa em uma org de prática nova. O objeto personalizado **Daily Sales** e os registros dele já estão lá, mas o CRM Analytics talvez ainda não os tenha copiado.

1. Faça login em login.salesforce.com com o usuário da sua org de prática.
2. Abra o Analytics Studio e vá ao **Data Manager**.
3. Olhe a conexão e ache o objeto Daily Sales. Confira se ele já rodou alguma vez.
4. Se não, rode a conexão inteira agora. Ela sincroniza todos os objetos dela.

Você só precisa fazer isso uma vez para este exercício, e só se não fez para um anterior, como o de dashboards ou de datasets. A sincronização pode rodar em segundo plano enquanto você olha os registros no Salesforce.

Se você pular, o objeto pode parecer vazio quando você criar o dataset. As telas mudaram desde 2021, então os nomes no Data Manager podem ser um pouco diferentes.
