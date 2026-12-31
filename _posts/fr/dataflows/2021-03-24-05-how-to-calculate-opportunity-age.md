---
title: Calculer l'âge d'une opportunité dans un dataflow
description: Calculez depuis combien de jours une affaire est ouverte avec daysBetween, ajoutez la date d'exécution, puis reliez le nœud et lancez le dataflow.
lang: fr
section: dataflows
number: 5
slug: how-to-calculate-opportunity-age
nav: Âge en jours
icon: calendar-clock
permalink: "/fr/dataflows/how-to-calculate-opportunity-age/"
video: fiVVRLc58Yw
start: 894.1
end: 1112.4
moments:
- at: 894
  label: Créer un champ numérique d'âge
- at: 918
  label: Comment daysBetween lit les dates
- at: 976
  label: Précision, échelle et valeur par défaut
- at: 1010
  label: Ajouter la date d'exécution
- at: 1058
  label: Relier le nœud et lancer
questions:
- q: Comment calculer en SAQL l'âge d'une opportunité ouverte ?
  a: Avec daysBetween entre la date de création et now(). Convertissez d'abord la date, par exemple toDate(CreatedDate_sec_epoch).
- q: Que sont la précision et l'échelle d'un champ numérique ?
  a: La précision est le nombre total de chiffres possibles. L'échelle est le nombre de chiffres après la virgule.
- q: Un dataflow échoue sur un nouveau champ date. Que vérifier d'abord ?
  a: Le format de date. Il doit correspondre à l'écriture de la valeur, heure comprise s'il y en a une.
snippets:
- title: Jours ouverts, affaires ouvertes et closes
  lang: saql
  code: |
    case
      when 'StageName' == "Closed Won" || 'StageName' == "Closed Lost"
        then daysBetween(toDate(CreatedDate_sec_epoch), toDate(CloseDate_sec_epoch))
      else daysBetween(toDate(CreatedDate_sec_epoch), now())
    end
links:
- title: 'Salesforce Ben : aperçu des transformations de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Pour une affaire clôturée, comptez de la création à la clôture. Pour une ouverte, de la création à aujourd'hui.

Il y a deux façons de donner une date à `daysBetween`. Vous pouvez utiliser le champ qui finit par `_sec_epoch`, la date en nombre. Ou convertir vous-même le texte, et le format doit alors correspondre exactement. Une date de création contient une heure. Une date de clôture, non.

Mettez le type sur Numeric, avec une échelle de 0, car vous voulez des jours entiers, et un défaut de 0.

Le troisième champ stocke l'heure d'exécution. Mettez-le sur un tableau de bord pour montrer l'âge des données. Un champ date demande un format, et l'éditeur ne le vérifie pas.

Reliez maintenant le nœud. Ouvrez le nœud register et changez sa source, ou faites glisser la flèche, mais attention : le bouton de suppression est tout près. Mettez à jour le dataflow et lancez-le après chaque petit changement.
