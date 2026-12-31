---
title: Lancer un dataflow et corriger un premier échec
nav: Lancer et corriger
description: Suivez le traitement dans Data Manager, ajoutez un champ oublié et corrigez l'erreur du premier lancement quand les objets synchronisés sont vides.
lang: fr
section: datasets
number: 6
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/fr/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309
end: 1697
moments:
- at: 1309
  label: Ce qui tourne à la création
- at: 1369
  label: Ajouter un champ oublié
- at: 1435
  label: Suivre le traitement
- at: 1474
  label: Corriger l'erreur du premier lancement
- at: 1584
  label: Trouver le nouveau jeu
- at: 1671
  label: Quel traitement passe d'abord
questions:
- q: Un dataflow échoue car un objet n'a pas été synchronisé. Que faire ?
  a: Lancez la synchro de cet objet depuis la connexion dans Data Manager, attendez la fin, puis relancez le dataflow.
- q: Vous ajoutez un champ au nœud digest mais il manque dans le jeu. Pourquoi ?
  a: Le changement n'a pas été transmis aux nœuds suivants, ou le dataflow n'a pas été mis à jour et relancé. Un jeu ne change qu'après une exécution réussie.
- q: Dans quel ordre planifier les traitements ?
  a: La synchro d'abord, puis les recettes ou dataflows des jeux de base, puis ceux qui combinent ces jeux.
---
Créer un jeu dans l'outil lance son dataflow. Tout le dataflow tourne, pas seulement votre partie : un dataflow partagé peut prendre plus de temps que prévu.

**Un champ oublié ?** Ouvrez le dataflow et trouvez le nœud qui lit l'objet. Ajoutez le champ, enregistrez et acceptez la proposition de le transmettre aux nœuds suivants. Mettez ensuite à jour et relancez. Sauter cette dernière exécution explique bien des champs « manquants ».

**Premier lancement raté ?** Dans une nouvelle org d'entraînement, le dataflow peut demander des objets jamais synchronisés. Allez à la connexion dans Data Manager, ouvrez son menu et lancez la synchro à la main. (La vidéo appelle cette zone Connect.) Puis relancez le dataflow.

Suivez les deux traitements dans le moniteur. Après le succès, actualisez Analytics Studio et le jeu apparaît.

Quand vous planifiez tout cela, pensez dans l'ordre : synchro, jeux de base, puis ce qui repose dessus. Un traitement qui démarre trop tôt travaille avec les lignes de la veille.
