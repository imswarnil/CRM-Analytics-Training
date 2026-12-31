---
title: 'Alerte de valeurs extrêmes : faut-il les retirer ?'
nav: Alerte d'extrêmes
description: La plupart des magasins vendent jusqu'à 500 pièces par jour, quelques lignes 5 000. Voyez l'alerte et comment décider d'un maximum.
lang: fr
section: stories
number: 11
slug: should-you-remove-outliers
icon: locate
permalink: "/fr/stories/should-you-remove-outliers/"
video: N1Z7GYS16Ug
start: 311.4
end: 492.6
moments:
- at: 311
  label: Où sont les alertes
- at: 357
  label: Regarder la répartition
- at: 387
  label: Se concentrer sur les jours normaux
- at: 399
  label: Demander d'abord au métier
- at: 431
  label: Comparer le modèle ensuite
- at: 471
  label: Comment les nombres sont groupés
questions:
- q: D'où viennent les valeurs extrêmes des ventes ?
  a: D'erreurs de saisie, d'événements spéciaux comme une liquidation, ou de quelques très gros clients. Les erreurs peuvent partir, mais les gros clients peuvent demander leur modèle.
- q: Que perdez-vous en filtrant les extrêmes des données d'entraînement ?
  a: 'Le modèle n''a pas appris de ces cas : ses prédictions pour eux sont peu fiables. Notez la limite et dites aux utilisateurs à quoi sert le modèle.'
---
Ouvrez les réglages du modèle pour voir ses alertes. Pour la quantité quotidienne, une alerte de valeurs extrêmes, que le graphique des valeurs explique. La plupart des lignes sont entre 0 et 500. Quelques-unes montrent 3 000, 4 000 voire 5 000.

Le modèle doit apprendre ce qui se passe un jour normal. Quelques valeurs énormes peuvent le tirer du mauvais côté. L'outil suggère un maximum d'environ 2 400.

N'acceptez pas aussitôt :

1. Trouvez quelques lignes extrêmes et montrez-les au métier. Erreur, fermeture de magasin, événement spécial ?
2. Convenez d'un maximum et mettez-le dans le filtre de la colonne.
3. Relancez le modèle et comparez sa qualité à la version d'avant.

Gardez le changement seulement si les deux réponses sont bonnes : le métier est d'accord et le modèle s'améliore.

Sur le même écran, on peut changer le découpage d'un nombre en groupes. Le défaut suffit pour commencer.
