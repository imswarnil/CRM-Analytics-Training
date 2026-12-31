---
title: Implante uma previsão sem um objeto do Salesforce
nav: Implantar sem objeto
description: Para pontuar um dataset ou chamar a previsão pela API, implante o mesmo modelo de novo sem objeto. O assistente é mais curto, sem mapa de campos.
lang: pt
section: deploy-predictions
number: 14
slug: how-to-deploy-without-an-object
icon: package
permalink: "/pt/deploy-predictions/how-to-deploy-without-an-object/"
video: rrJG90wzjqw
start: 134.7
end: 319.1
moments:
- at: 134
  label: Pontue um dataset
- at: 168
  label: Teste o modelo em silêncio
- at: 182
  label: Uma lista dos melhores negócios
- at: 209
  label: É preciso uma segunda previsão
- at: 253
  label: Implante o mesmo modelo de novo
- at: 284
  label: Não escolha objeto do Salesforce
questions:
- q: Um vendedor quer ver primeiro os negócios mais promissores. O cartão na página de registro basta?
  a: Não, porque o cartão mostra um negócio por vez. Pontue todos os negócios abertos, mostre em uma lista ordenada ou em um dashboard e use o cartão para os detalhes.
- q: O mesmo modelo pode estar por trás de duas previsões?
  a: Sim. Você pode implantá-lo uma vez para um objeto e uma vez sem objeto. Quando melhorar o modelo, atualize as duas, ou elas vão dar respostas diferentes.
---
Um cartão é bom para um registro. Um vendedor com 80 negócios abertos quer uma lista com as melhores chances no topo. Para isso, você adiciona a previsão a um dataset e cria um dashboard sobre ele.

Isso também ajuda nos testes. Pontue os dados todo dia, não conte a ninguém e veja o quanto o modelo chega perto dos resultados reais.

A previsão do último vídeo pertence ao objeto Daily Sales. Para um dataset, você implanta o mesmo modelo uma segunda vez:

1. Abra o modelo e clique em **Deploy Model**.
2. Crie uma previsão nova. Coloque algo como EXT no nome, para distinguir as duas.
3. Escolha implantar sem conectar a um objeto do Salesforce.
4. Defina segmentos se tiver vários modelos e os campos que os usuários podem mudar.
5. Implante.

Nesta versão não há mapeamento de campos, campo de previsão nem estado terminal. Você liga as colunas depois, onde usar a previsão. A API também pode usá-la.
