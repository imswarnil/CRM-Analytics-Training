---
title: Renommer et cloner une page de tableau de bord
nav: Renommer et cloner
description: Renommez la première page, clonez-la avec tous ses widgets en place, retirez le tableau d'une copie et reliez Summary à Details.
lang: fr
section: dashboard-pages
number: 2
slug: how-to-rename-and-clone-a-page
icon: copy
permalink: "/fr/dashboard-pages/how-to-rename-and-clone-a-page/"
video: eBN3EyA-wN8
start: 98.0
end: 224.3
moments:
- at: 98
  label: Le tableau de bord avant le changement
- at: 120
  label: Renommer la page en Summary
- at: 134
  label: La cloner en Details
- at: 160
  label: Supprimer le tableau, ajouter un lien
- at: 187
  label: Mettre une icône dans le bouton
- at: 212
  label: Relier le bouton à Details
questions:
- q: Pourquoi cloner une page au lieu d'en ajouter une vide ?
  a: Le clone garde chaque widget à la même place. En passant d'une page à l'autre, seule la partie modifiée semble bouger.
- q: Il vous faut le même filtre sur plusieurs pages du tableau de bord. Que faites-vous ?
  a: Placez le widget de filtre sur chaque page et faites utiliser aux copies la même requête. La sélection reste alors la même quand on change de page.
snippets:
- title: Un widget lien qui ouvre une autre page (JSON du tableau de bord)
  lang: json
  code: |
    "link_1": {
      "type": "link",
      "parameters": {
        "destinationType": "page",
        "destinationLink": { "name": "details" },
        "includeState": false,
        "text": "Show Details",
        "textAlignment": "center",
        "textColor": "#44A2F5",
        "fontSize": 12
      }
    }
---
Au départ, une page avec deux widgets en haut, un tableau de valeurs au milieu et un graphique en dessous. Le but est une page de synthèse sans le tableau et une page de détail avec.

1. Ouvrez le menu de l'onglet de page, appelé Untitled au début, et renommez-la **Summary**.
2. Rouvrez le menu et choisissez de cloner la page. La copie a les mêmes widgets aux mêmes endroits.
3. Renommez la copie **Details**.
4. Revenez à **Summary**, sélectionnez le tableau de valeurs et supprimez-le.
5. Faites glisser un widget **Link** et remontez les autres widgets pour combler le vide.
6. Écrivez le texte du bouton, par exemple « Show Details ». Un emoji collé sert d'icône.
7. Réglez la destination du lien sur **Page in Layout** et choisissez **Details**.

Clonez avant de supprimer. Si vous construisez la seconde page de zéro, de petits décalages font sauter l'écran quand on passe d'une page à l'autre.

Vérifiez sur quel onglet vous êtes avant de supprimer le tableau. À ce moment-là, les deux pages se ressemblent.
