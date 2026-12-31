---
title: 'App Einstein Accuracy Analytics: previsto x real'
nav: App de precisão
description: Crie o app de precisão no Model Manager para comparar resultados previstos e reais. Veja o que precisa estar pronto e por que se esquece esse passo.
lang: pt
section: model-manager
number: 3
slug: how-to-measure-accuracy
icon: gauge
permalink: "/pt/model-manager/how-to-measure-accuracy/"
video: CMAFDfxLQLc
start: 298.4
end: 450.2
moments:
- at: 298
  label: Quando Analyze Accuracy aparece
- at: 313
  label: O app cria um dashboard
- at: 341
  label: Ache a página de ajuda
- at: 392
  label: Planeje a vida depois de entrar no ar
questions:
- q: O que precisa estar pronto antes de criar o app de precisão?
  a: Um modelo ativo, registros pontuados, campos do modelo mapeados ao objeto do Salesforce e as permissões para criar o app. Você também precisa de um estado terminal, ou não há o que comparar.
- q: Como você decidiria que um modelo precisa ser retreinado?
  a: Combine uma precisão mínima antes de entrar no ar e acompanhe a tendência. Uma semana fraca pode ser acaso, mas uma queda constante, ou muitos valores que o modelo nunca viu, significa que é hora de retreinar.
links:
- title: Gerenciar modelos do Einstein Discovery no mundo real
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
**Analyze Accuracy** (analisar precisão) cria um app de análise a partir de um modelo pronto. O dashboard dele compara o campo previsto com o campo real nos registros que chegaram ao estado terminal.

Se você não vê a opção, confira estes pontos:

1. A previsão tem um modelo ativo.
2. Pelo menos um registro foi pontuado.
3. Os campos do modelo estão mapeados ao objeto do Salesforce.
4. Você tem as permissões para criar o app.

As instruções ficam bem fundo na Salesforce Help. Procure lá por "Accuracy Analytics App" em vez de clicar pelo menu, porque o menu mudou desde o vídeo.

Planos de projeto muitas vezes deixam essa parte de fora. As equipes gastam o tempo na qualidade do modelo antes do lançamento, e depois ninguém confere as pontuações. Coloque no plano uma verificação mensal e dê um responsável. Um administrador de analytics pode fazer isso, porque os dados de pontuação e o dashboard já estão na mesma plataforma.
