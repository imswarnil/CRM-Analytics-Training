---
title: Relier des parties de date entre deux jeux de données
description: Le filtre de date agit sur les deux jeux, mais pas un clic sur une barre mensuelle. Reliez les champs année et mois que le graphique envoie vraiment.
lang: fr
section: bindings
number: 23
slug: how-to-connect-date-parts
nav: Relier les dates
icon: calendar-range
permalink: "/fr/bindings/how-to-connect-date-parts/"
video: _PUHjhqmH9I
start: 710.1
end: 1015.3
moments:
- at: 710
  label: Préparer les parties de date
- at: 784
  label: Dates reliées et filtre de date
- at: 828
  label: Un clic sur un mois ne fait rien
- at: 856
  label: Le vrai nom d'un groupe de date
- at: 894
  label: Modifier la connexion en JSON
- at: 984
  label: Tester le clic
questions:
- q: Deux jeux sont reliés sur Close Date, mais un clic sur un mois ne filtre pas l'autre graphique. Pourquoi ?
  a: Le graphique envoie le champ combiné année et mois, pas la date. Ce champ combiné a besoin de sa propre connexion.
- q: Où calculer une tranche de date comme « This week » ou « Late » ?
  a: Dans la recette ou le dataflow. Cela devient un champ normal que tous peuvent filtrer, sans binding.
snippets:
- title: Une connexion sur année et mois
  lang: json
  code: |
    "dataSourceLinks": [
      {
        "label": "Close month",
        "name": "Link_Close_Month",
        "fields": [
          {
            "dataSourceName": "opportunities",
            "dataSourceType": "saql",
            "fieldName": "CloseDate_Year~~~CloseDate_Month"
          },
          {
            "dataSourceName": "opportunity_products",
            "dataSourceType": "saql",
            "fieldName": "Opportunity.CloseDate_Year~~~Opportunity.CloseDate_Month"
          }
        ]
      }
    ]
---
Deux jeux de données sont reliés sur la date de clôture. Le filtre de date en haut change les deux graphiques, comme prévu. Mais un clic sur une barre de mois ne change que son jeu.

La raison est ce qu'envoie le graphique. Un graphique groupé par année et mois n'envoie pas une date. Il envoie un champ combiné avec trois tildes au milieu, `CloseDate_Year~~~CloseDate_Month`. Votre connexion ne le contient pas.

1. Regardez la requête du graphique et copiez le nom du groupe de date.
2. Ouvrez le JSON et trouvez `dataSourceLinks`.
3. Copiez la connexion de la date et collez-la en nouvelle.
4. Dans la copie, utilisez le nom année et mois pour chaque jeu.

Gardez aussi l'originale. Le filtre de date en a toujours besoin. La vidéo la modifie directement pour gagner du temps.

Si un graphique groupe par trimestre, faites une connexion pour le nom du trimestre. Pour vos propres groupes de date, ajoutez un champ dans la recette et reliez-le.
