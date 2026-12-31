---
title: "Confira o acesso de um usuário ao CRM Analytics"
description: "Abra um usuário na Configuração e confira duas listas: licenças de conjunto de permissões e conjuntos de permissões atribuídos. Ele precisa dos dois."
lang: pt
section: crm-analytics-setup
number: 7
slug: check-user-access
nav: "Conferir o acesso"
icon: user-check
permalink: /pt/crm-analytics-setup/check-user-access/
video: "0UrasqsdHXU"
start: 442
end: 518
moments:
  - at: 442
    label: "Abra o usuário na Configuração"
  - at: 457
    label: "Confira a licença"
  - at: 487
    label: "Confira o conjunto de permissões"
questions:
  - q: "Um usuário tem a licença, mas não vê um dashboard. O que você confere?"
    a: "Primeiro o conjunto de permissões, depois se o app foi compartilhado com o usuário e, por fim, o predicado de segurança do dataset, que pode ocultar todas as linhas."
  - q: "Como você daria acesso a 200 usuários de uma vez?"
    a: "Abra o conjunto de permissões, escolha Manage Assignments e selecione vários usuários juntos. Para listas maiores, carregue as atribuições com o Data Loader."
snippets:
  - title: "SOQL: quais licenças este usuário tem?"
    lang: text
    code: |
      SELECT PermissionSetLicense.MasterLabel
      FROM PermissionSetLicenseAssign
      WHERE Assignee.Username = 'ana@example.com'
  - title: "SOQL: quais conjuntos de permissões este usuário tem?"
    lang: text
    code: |
      SELECT PermissionSet.Label
      FROM PermissionSetAssignment
      WHERE Assignee.Username = 'ana@example.com'
        AND PermissionSet.IsOwnedByProfile = false
---
Quando alguém disser que o Analytics não funciona, comece pelo registro de usuário da pessoa.

1. Na Configuração, abra Users e clique no nome da pessoa.
2. Encontre **Permission Set License Assignments**, as licenças atribuídas. A CRM Analytics Plus deve estar ali. O usuário do vídeo também tem uma licença Sales Analytics, que cobre um app pronto e não o produto completo.
3. Encontre **Permission Set Assignments**, os conjuntos de permissões atribuídos. Deve aparecer pelo menos um com permissões do Analytics.
4. Clique em um conjunto de permissões, abra System Permissions e role a página para ver quais permissões do Analytics estão marcadas. O conjunto padrão de administrador tem quase todas.

O caso mais comum é uma licença sem conjunto de permissões. A licença sozinha não basta.

Procure também o problema contrário. O conjunto padrão de administrador é fácil de atribuir e dá um controle muito amplo. Se um leitor tiver esse conjunto, troque por um menor. Para muitos usuários, as consultas da aba Exemplos de código são mais rápidas do que clicar.
