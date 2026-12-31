---
title: Afficher et masquer un tableau avec les pages
nav: Afficher ou masquer
description: Reliez deux pages avec des boutons Show Details et Hide Details pour qu'un tableau semble s'ouvrir et se fermer. Testez les deux boutons en aperçu.
lang: fr
section: dashboard-pages
number: 3
slug: how-to-show-and-hide-a-table
icon: eye
permalink: "/fr/dashboard-pages/how-to-show-and-hide-a-table/"
video: eBN3EyA-wN8
start: 218
end: 335
moments:
- at: 218
  label: Faire de la place au second bouton
- at: 245
  label: Relier Details à Summary
- at: 258
  label: Tester les boutons en aperçu
- at: 300
  label: Rendre une image cliquable
questions:
- q: Comment afficher ou masquer un widget sans écrire de code ?
  a: Créez deux pages identiques à ce widget près, et reliez-les avec des widgets lien qui mènent à une page de la mise en page.
- q: Comment faire qu'une image d'un tableau de bord ouvre une autre page ?
  a: Mettez l'image en fond d'un conteneur et placez par-dessus un widget lien transparent. L'utilisateur clique sur le lien mais voit l'image.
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
links:
- title: 'Salesforce Developers : exemple de JSON de tableau de bord'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-wave-designer.html
---
Les deux pages existent maintenant. Il manque le passage entre elles.

1. Sur **Summary**, sélectionnez le widget lien, choisissez **Page in Layout** comme destination et prenez **Details**.
2. Ouvrez **Details**. Gardez le tableau et descendez les widgets pour faire de la place à un bouton.
3. Ajoutez un widget lien avec le texte « Hide Details » et envoyez-le vers **Summary**.
4. Prévisualisez le tableau de bord et appuyez sur les deux boutons.

Placez les deux boutons exactement au même endroit. L'œil voit alors un seul bouton dont le texte change, et le tableau semble s'ouvrir et se fermer.

Si un bouton ne fait rien, vérifiez d'abord sa destination. Un nouveau widget lien n'a pas de page définie, et on l'oublie facilement sur la seconde page.

La même idée fonctionne avec une image. Donnez à un conteneur une image de fond, posez dessus un lien transparent, et un clic sur l'image emmène l'utilisateur où vous voulez.
