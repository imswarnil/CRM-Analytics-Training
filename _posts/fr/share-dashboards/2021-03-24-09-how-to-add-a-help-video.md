---
title: Ajouter un lien vers une vidéo d'aide à un widget
description: Via l'onboarding d'un widget, ajoutez un lien d'aide ou une vidéo YouTube, ouverte par Learn dans le menu. Utilisez l'adresse d'intégration.
lang: fr
section: share-dashboards
number: 9
slug: how-to-add-a-help-video
nav: Liens d'apprentissage
icon: graduation-cap
permalink: "/fr/share-dashboards/how-to-add-a-help-video/"
video: O3VOuWrCsIY
start: 1225.9
end: 1416.2
moments:
- at: 1225
  label: L'aide dans le tableau de bord
- at: 1263
  label: Ajouter un titre et une adresse
- at: 1287
  label: Ce que voit l'utilisateur
- at: 1324
  label: Pourquoi le lien YouTube échoue
- at: 1366
  label: Copier l'adresse d'intégration
questions:
- q: Les utilisateurs demandent sans cesse comment un chiffre est calculé. Comment l'expliquer dans le tableau de bord ?
  a: 'Ajoutez un lien d''apprentissage dans l''onboarding du widget, vers une courte vidéo ou page sur le calcul. Il reste à côté du chiffre : personne n''a à chercher un document.'
- q: Un lien YouTube dans un tableau de bord montre un cadre vide. Pourquoi ?
  a: La page de lecture normale n'autorise pas son affichage dans un autre site. Utilisez l'adresse d'intégration, via Share puis Embed.
snippets:
- title: Adresse YouTube qui marche dans un widget
  lang: text
  code: |
    Does not work: https://www.youtube.com/watch?v=VIDEO_ID
    Works:         https://www.youtube.com/embed/VIDEO_ID
---
Les nouveaux utilisateurs ignorent souvent ce que signifie un graphique ou comment son chiffre est calculé. Vous pouvez attacher la réponse au widget lui-même.

1. Modifiez le tableau de bord et sélectionnez le widget.
2. Dans ses propriétés, ouvrez **Onboarding**.
3. Saisissez un titre, par exemple How we count open deals.
4. Collez l'adresse d'une vidéo ou d'une page d'aide, puis enregistrez.

En mode affichage, le menu du widget a désormais **Learn**. Il liste les aides du tableau de bord, et un clic ouvre la vidéo.

Une chose échoue chez presque tout le monde : l'adresse YouTube normale ne marche pas ici. Il faut l'adresse d'intégration. Sur YouTube, appuyez sur **Share**, puis **Embed**, et copiez seulement l'adresse entre les guillemets après `src`. Ne collez pas tout le bloc de code.

Gardez chaque vidéo courte et sur un seul graphique. Cela vous évite de répondre à la même question de nombreuses fois.
