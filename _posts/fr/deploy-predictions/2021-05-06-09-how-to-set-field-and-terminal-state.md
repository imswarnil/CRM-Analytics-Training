---
title: Champ de prédiction, état final et variables d'action
nav: Champ et état final
description: 'Les dernières étapes de l''assistant : stocker le score dans un champ, dire quand un enregistrement est fini, fixer les segments et les champs modifiables.'
lang: fr
section: deploy-predictions
number: 9
slug: how-to-set-field-and-terminal-state
icon: flag
permalink: "/fr/deploy-predictions/how-to-set-field-and-terminal-state/"
video: yS1hQtdjGr4
start: 1702.1
end: 1917.0
moments:
- at: 1702
  label: Créer un champ pour le score
- at: 1746
  label: Dire quand l'enregistrement est fini
- at: 1771
  label: 'Ici : la quantité est saisie'
- at: 1795
  label: 'Pour les affaires : clôturée'
- at: 1819
  label: Un segment par modèle
- at: 1857
  label: Champs que l'utilisateur peut changer
questions:
- q: Pourquoi stocker une prédiction dans un champ si la page l'affiche déjà ?
  a: Rapports, vues de liste et automatisations ont besoin d'une valeur stockée. Il la faut aussi pour comparer ensuite la prédiction au résultat réel.
- q: Quel état final pour prédire le temps de résolution d'un case ?
  a: 'Le case est fermé. Le temps réel est alors connu : rien à prédire, et les deux valeurs se comparent.'
---
Quatre choix restent dans l'assistant.

**Le champ de prédiction.** C'est un champ personnalisé de l'objet qui contient le score. Donnez-lui un nom compréhensible, comme Predicted Quantity.

**L'état final** (terminal state). Cette règle dit quand un enregistrement est terminé. Pour Daily Sales : la quantité est de zéro ou plus, donc quelqu'un l'a saisie. Pour une opportunité : elle est clôturée. Plus besoin de nouvelle prédiction, et le score stocké se compare à ce qui s'est passé.

**Les segments.** Avec un modèle, passez. Avec deux, chacun reçoit un filtre, pour que chaque enregistrement aille au bon.

**Les variables d'action** (actionable variables). Choisissez les champs que l'utilisateur peut influencer. Un manager peut changer la remise et la promotion, pas déplacer le magasin dans une autre ville. Si vous choisissez la ville, la carte donne des conseils absurdes.

Relisez les réglages et cliquez sur **Deploy**. Les libellés de l'assistant actuel diffèrent un peu de la vidéo : lisez chaque étape avant Next.
