---
title: As quatro camadas de segurança de um dataset
nav: Quatro camadas de acesso
description: Login, licença e permissões, compartilhamento do app e depois linhas. Confira nessa ordem quando um usuário vê demais ou não vê nada.
lang: pt
section: security
number: 1
slug: the-four-layers-explained
icon: layers-2
permalink: "/pt/security/the-four-layers-explained/"
video: bMAmFPI1qLY
start: 3.4
end: 134.9
moments:
- at: 3
  label: 'Login: quem é você?'
- at: 28
  label: Licença e permissões
- at: 68
  label: Acesso a um app
- at: 81
  label: Acesso às linhas
- at: 107
  label: E os campos individuais?
questions:
- q: Dois usuários abrem o mesmo dashboard e veem totais diferentes. É uma falha?
  a: Normalmente não. A segurança em nível de linha do dataset dá a cada usuário só as linhas que ele pode ver, então os totais são diferentes.
- q: Como você esconde um campo sensível de alguns usuários do CRM Analytics?
  a: Datasets não têm segurança em nível de campo. Deixe o campo fora do dataset compartilhado e crie um segundo dataset com ele em um app que só as pessoas certas podem abrir.
links:
- title: 'Trailhead: controle o acesso e proteja seus dados'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_setup/wave_think_about_security_and_data_access
- title: 'Salesforce: guia de segurança do Analytics (PDF)'
  url: https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/bi_admin_guide_security.pdf
---
O acesso no CRM Analytics é decidido em quatro camadas, de fora para dentro.

1. **Login.** Você é um usuário do Salesforce e consegue entrar.
2. **Licença e permissões.** Uma licença de conjunto de permissões e um conjunto de permissões decidem o que você pode fazer, como ver, explorar ou criar.
3. **App.** Dashboards, lentes e datasets ficam em apps. Se um app não é compartilhado com você, você nem sabe que ele existe.
4. **Linhas.** Duas pessoas abrem o mesmo dashboard. Uma vê 10.000 linhas, a outra 5.000. A segurança do dataset decide isso.

Quando alguém relatar um problema, passe pelas camadas nessa ordem. "Não acho o dashboard" é a camada três. "O dashboard está vazio" costuma ser a camada quatro.

A segurança em nível de campo do Salesforce não passa para um dataset. Se o Integration User consegue ler um campo de salário e você o adiciona a um dataset, todos com acesso a esse dataset podem vê-lo. Deixe esses campos de fora ou guarde em um dataset separado.
