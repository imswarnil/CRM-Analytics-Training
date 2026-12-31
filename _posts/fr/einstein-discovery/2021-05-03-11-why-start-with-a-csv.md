---
title: 'Commencer par un CSV : deux phases d''un projet'
nav: Petit puis complet
description: Chargez d'abord un CSV rapide, trouvez les 25 à 30 champs utiles, puis seulement construisez le vrai flux. N'attendez pas des données parfaites.
lang: fr
section: einstein-discovery
number: 11
slug: why-start-with-a-csv
icon: footprints
permalink: "/fr/einstein-discovery/why-start-with-a-csv/"
video: 8j8znCSR_SU
start: 1108.6
end: 1438.1
moments:
- at: 1108
  label: 'Phase 1 : un CSV rapide'
- at: 1143
  label: Ne pas commencer par les pipelines
- at: 1233
  label: Assez bon et en service
- at: 1259
  label: Et les données sales ?
- at: 1314
  label: Actualisation, durées et indicateurs
- at: 1406
  label: Comment les gens l'utiliseront-ils ?
questions:
- q: Pourquoi commencer un projet Einstein Discovery par un fichier CSV ?
  a: Vous apprenez en quelques heures quels champs comptent. Construire d'abord tout le pipeline coûte des semaines sur des champs que le modèle n'utilisera peut-être jamais.
- q: À quelle fréquence actualiser un modèle déployé ?
  a: Pas chaque jour. Actualisez-le quand l'exactitude baisse, quand l'activité change, ou selon un plan, tous les quelques mois. Les scores peuvent être mis à jour chaque jour.
- q: Pourquoi une durée est-elle souvent une meilleure entrée qu'une date ?
  a: Une date comme le 3 mai 2019 ne reviendra pas. « 24 mois avec le même téléphone » se compare entre clients et a encore un sens l'an prochain.
---
Beaucoup de projets se bloquent avant le premier modèle, car l'équipe veut d'abord connecter tous les systèmes. Travaillez plutôt en deux phases.

**Phase 1.** Exportez quelques CSV et chargez-les. Lancez une story, lisez les alertes, changez quelque chose et relancez. Vous pouvez partir de 200 champs, mais à la fin un modèle en utilise normalement environ 25 à 30.

**Phase 2.** Vous savez maintenant quels champs comptent. Construisez le vrai flux pour eux seulement, avec jointures, durées comme « mois depuis la dernière commande » et indicateurs selon une condition.

Les données n'ont pas à être parfaites. Des erreurs réparties également entre les groupes nuisent moins. Si une région a des données bien pires que les autres, corrigez d'abord cela, car le modèle apprendra les erreurs comme des faits.

Un modèle qui aide les utilisateurs aujourd'hui vaut souvent plus qu'un mois de travail pour 2 % d'exactitude en plus.

Décidez aussi tôt où l'on verra le résultat : sur une page d'enregistrement, dans un tableau de bord avec le top dix, ou dans un autre système.
