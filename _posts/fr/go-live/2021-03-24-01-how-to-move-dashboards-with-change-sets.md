---
title: Déplacer des tableaux de bord en production avec les change sets
nav: Change sets
description: Les change sets sont le moyen simple de passer les tableaux de bord CRM Analytics de la sandbox à la production. Voyez ce que la Metadata API vous laisse faire.
lang: fr
section: go-live
number: 1
slug: how-to-move-dashboards-with-change-sets
icon: package-open
permalink: "/fr/go-live/how-to-move-dashboards-with-change-sets/"
video: "-_XMAbPTbW4"
start: 15.2
end: 124.3
moments:
- at: 15
  label: Les façons de déplacer son travail
- at: 38
  label: Les Id des jeux de données diffèrent
- at: 78
  label: Emporter le XMD du jeu de données
- at: 90
  label: Mise en forme conditionnelle à part
questions:
- q: Un tableau de bord fonctionne en sandbox et affiche des erreurs après copie de son JSON en production. Pourquoi ?
  a: Le JSON peut contenir l'Id du jeu de données de la sandbox. La production a un autre Id pour le même jeu de données, il faut donc le remplacer.
- q: Vous avez déployé un tableau de bord et son dataflow, mais les graphiques sont vides. Que reste-t-il à faire ?
  a: Lancez la synchronisation et le dataflow ou la recette en production. Un déploiement déplace les définitions, pas les lignes d'un jeu de données.
links:
- title: 'Salesforce Developers : empaquetage du XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Vous avez construit un tableau de bord en sandbox et le voulez en production. Il y a deux façons courantes.

**Les change sets** sont le choix le plus sûr pour la plupart des équipes. Vous choisissez les éléments dans Setup, les téléversez et les déployez dans l'autre org. Regardez les dépendances avant de téléverser, car un tableau de bord ne sert à rien sans son jeu de données et le traitement qui le remplit.

**La Metadata API** ou le JSON copié donnent plus de contrôle et plus de choses à corriger à la main :

- Le JSON du tableau de bord peut contenir des Id de jeux de données. L'Id en production est différent : trouvez-le et remplacez-le.
- Le XMD du jeu de données, avec libellés, formats et couleurs, doit aussi être déplacé.
- Le XMD du tableau de bord contient la mise en forme conditionnelle. Si vous l'oubliez, le tableau de bord marche mais les couleurs ont disparu.

Aucune des deux ne déplace les données. Après le déploiement, lancez la synchro et la recette ou le dataflow en production.

Vérifiez le prédicat de sécurité de chaque jeu de données en production avant de partager l'application.
