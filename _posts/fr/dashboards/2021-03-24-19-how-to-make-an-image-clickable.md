---
title: Rendre une image cliquable sur un tableau de bord
nav: Image ou logo cliquable
description: Un lien invisible sur une image fait office de bouton. Construisez-le avec un fond de conteneur, puis testez que la sélection arrive à la cible.
lang: fr
section: dashboards
number: 19
slug: how-to-make-an-image-clickable
icon: image-play
permalink: "/fr/dashboards/how-to-make-an-image-clickable/"
video: 947dd51bXE4
start: 1417.9
end: 1584.2
moments:
- at: 1417
  label: Une image qui sert de lien
- at: 1430
  label: Mettre l'image dans un conteneur
- at: 1442
  label: Placer un lien par-dessus
- at: 1468
  label: Rendre le lien invisible
- at: 1496
  label: Tester en aperçu
- at: 1549
  label: Vérifier que le filtre arrive
- at: 1562
  label: Revenir à la vue initiale
questions:
- q: Pourquoi mettre l'image dans un conteneur et non un widget image ?
  a: Les widgets ne peuvent pas se chevaucher sur le canevas. Un conteneur peut porter une image de fond et contenir un autre widget, ici le lien.
- q: Un widget lien n'ouvre rien. Que vérifier d'abord ?
  a: Qu'un tableau de bord cible est bien sélectionné. Le type peut être tableau enregistré alors que le tableau lui-même est vide.
- q: Comment effacer toutes les sélections d'un coup ?
  a: Avec le bouton Return to Initial View. Il remet sélections et filtres à l'état enregistré du tableau de bord.
links:
- title: 'Trailhead : rendre les widgets interactifs'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Vous voulez un logo qui ouvre un autre tableau de bord. L'astuce est une image avec un lien invisible dessus.

1. Ajoutez un conteneur et mettez l'image en fond. Ajustez-la à la hauteur.
2. Placez un widget lien dans le conteneur, aussi grand que l'image.
3. Choisissez le tableau de bord cible dans le lien.
4. Mettez la couleur de fond du lien sur personnalisée et poussez la transparence au bout.
5. Faites de même avec la couleur du texte.

En aperçu, on ne voit que l'image, mais un clic ouvre le tableau de bord.

Testez chaque lien. Dans la vidéo, l'un ne fait rien d'abord, faute de cible sélectionnée. Une fois corrigé, l'opportunité choisie reste sélectionnée sur le second tableau.

Pour effacer vos clics et recommencer, utilisez **Return to Initial View**.

Un lien invisible a une faiblesse : personne ne sait qu'il est là. Utilisez-le là où l'on attend un clic, comme un logo ou une icône.
