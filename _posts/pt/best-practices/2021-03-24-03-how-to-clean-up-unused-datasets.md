---
title: Limpe datasets sem uso e nós do dataflow
nav: Limpar os trabalhos
description: Datasets antigos continuam rodando nos dataflows e custam tempo e linhas. Ache os que ninguém consulta, faça backup do arquivo e remova os nós deles.
lang: pt
section: best-practices
number: 3
slug: how-to-clean-up-unused-datasets
icon: trash-2
permalink: "/pt/best-practices/how-to-clean-up-unused-datasets/"
video: U0hTmWpG_1g
start: 227.9
end: 333.4
moments:
- at: 227
  label: Use mais de um trabalho de dados
- at: 254
  label: Nós antigos continuam rodando
- at: 266
  label: Ache datasets que ninguém usa
- at: 292
  label: Um propósito claro por dataset
- at: 321
  label: Conheça os limites
questions:
- q: Seu dataflow noturno leva três horas. Onde você olha primeiro?
  a: Nos detalhes do trabalho no monitor, para ver quais nós demoram mais. Depois remova os nós de datasets sem uso, retire campos que ninguém precisa e divida o resto em trabalhos separados.
- q: Você apaga um dataset e no dia seguinte ele volta. Por quê?
  a: A receita ou o dataflow ainda grava nele. Remova primeiro o nó de saída ou de registro do trabalho e depois apague o dataset.
---
Nos primeiros meses de um projeto, você cria muitos datasets para testar coisas. Depois usa cinco deles, e os outros quinze continuam rodando toda noite. Eles tomam tempo, e as linhas deles contam para o seu limite.

Uma limpeza é assim:

1. No Data Manager, abra a lista de datasets e veja quando cada um foi consultado pela última vez.
2. Anote os que ninguém usa há muito tempo.
3. Pergunte aos donos. Um relatório de fim de ano pode parecer sem uso em junho.
4. Baixe o dataflow como backup.
5. Encontre os nós que criam esses datasets e remova-os.
6. Execute o trabalho e compare o tempo.

Remova o nó, não só o dataset. Se o nó ficar, a próxima execução cria o dataset de novo.

Use vários trabalhos menores, para que cada um tenha seu próprio agendamento. Decida do que trata cada dataset. Coloque as chaves comuns, como o Id da conta, em todos, para que um dashboard possa ligar uns aos outros.
