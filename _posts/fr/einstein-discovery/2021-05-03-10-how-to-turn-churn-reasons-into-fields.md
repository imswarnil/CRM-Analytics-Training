---
title: Transformer les motifs de churn en champs du jeu
nav: Des motifs aux champs
description: Un opérateur téléphonique montre comment passer des groupes de clients aux motifs puis à des champs. C'est l'ingénierie des variables.
lang: fr
section: einstein-discovery
number: 10
slug: how-to-turn-churn-reasons-into-fields
icon: smartphone
permalink: "/fr/einstein-discovery/how-to-turn-churn-reasons-into-fields/"
video: 8j8znCSR_SU
start: 764.4
end: 1107.6
moments:
- at: 764
  label: Le churn chez un opérateur
- at: 786
  label: Quatre groupes de clients
- at: 826
  label: Pourquoi les groupes comptent
- at: 851
  label: Les motifs de chaque groupe
- at: 929
  label: Transformer les motifs en métriques
- at: 1056
  label: La compétence qui fait la différence
questions:
- q: Qu'est-ce que l'ingénierie des variables ? Donnez un exemple.
  a: Créer de nouveaux champs d'entrée à partir des données. Par exemple, transformer la date du dernier changement de téléphone en nombre de mois écoulés.
- q: Le métier parle de groupes de clients absents des données. Que faire ?
  a: Voir si une règle peut les créer, comme l'âge ou le type de forfait. Convenir de la règle avec le métier, ajouter le champ dans une recette et tester s'il améliore le modèle.
---
Un opérateur veut savoir pourquoi les abonnés partent. Ne partez pas de la table. Partez des gens, en trois étapes.

1. **Groupes.** Le métier pense aux adolescents, aux seniors, aux familles et aux professionnels.
2. **Motifs.** Chaque groupe part pour ses raisons. Les ados veulent le dernier téléphone ou ont des amis sur un autre réseau. Les seniors trouvent difficile de changer de téléphone. Les familles cherchent une bonne offre groupée.
3. **Champs.** Transformez chaque motif en chose mesurable. « Veut le dernier téléphone » devient le temps depuis le dernier remplacement. « Amis sur un autre réseau » devient le nombre d'appels vers d'autres réseaux.

L'étape 3 est ce qu'on appelle l'ingénierie des variables (feature engineering). Ces champs ne sont en général pas encore dans vos données.

Vous n'aurez pas la liste complète du premier coup, et ce n'est pas grave. Lancez une première version et ajoutez des champs ensuite. Ce qui ne marche pas, c'est charger toutes vos colonnes en espérant que le modèle trouve une raison jamais enregistrée.
