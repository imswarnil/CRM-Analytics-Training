---
title: Carregue códigos postais como dimensão para um mapa
nav: Código postal dimensão
description: Envie um CSV para um mapa personalizado e mude o código postal de medida para dimensão. Sem essa mudança, não dá para agrupar o mapa por código postal.
lang: pt
section: custom-maps
number: 2
slug: how-to-load-zip-codes
icon: hash
permalink: "/pt/custom-maps/how-to-load-zip-codes/"
video: vE_KkxSHG7I
start: 135.4
end: 262.4
moments:
- at: 135
  label: Os arquivos necessários
- at: 152
  label: Crie um dataset a partir de um CSV
- at: 207
  label: O código postal chega como medida
- at: 219
  label: Mude para dimensão
- at: 244
  label: Acompanhe o envio no monitor
questions:
- q: Por que um código postal deve ser uma dimensão e não uma medida?
  a: Você agrupa por código postal e nunca soma códigos postais. Como texto, ele também mantém um zero no começo, que um número perderia.
- q: Depois de enviar um CSV, um campo pelo qual você quer agrupar não aparece na lista. Por quê?
  a: Provavelmente foi lido como medida por só ter dígitos. Mude o tipo do campo para dimensão durante o envio e carregue o arquivo de novo.
---
Um mapa precisa de duas coisas: as formas e os dados. Esta parte prepara os dados.

1. No Analytics Studio, escolha **Create**, depois **Dataset**, depois **CSV File**.
2. Selecione o arquivo, aqui uma lista de códigos postais de Los Angeles com alguns números, como salários, e vá para o próximo passo.
3. Dê um nome ao dataset.
4. Na prévia dos campos, clique na coluna do código postal. Ela foi lida como medida, porque só tem dígitos.
5. Mude o **Field Type** (tipo do campo) para **Dimension** (dimensão).
6. Envie o arquivo e acompanhe o trabalho no monitor do Data Manager.

O passo 5 é o que as pessoas esquecem. Uma medida é algo que se soma. A soma de dois códigos postais não significa nada, e uma medida não pode ser o grupo que liga linhas às formas do mapa.

A mesma regra vale para números de loja, de conta e de telefone. Se você nunca faria contas com ele, transforme em dimensão.
