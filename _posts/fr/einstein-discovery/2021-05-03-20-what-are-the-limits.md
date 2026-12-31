---
title: Les limites d'Einstein Discovery et l'après-déploiement
nav: Limites et suite
description: Connaissez les limites de lignes et de colonnes avant de planifier, cherchez les chiffres actuels dans Salesforce Help et surveillez chaque modèle.
lang: fr
section: einstein-discovery
number: 20
slug: what-are-the-limits
icon: ruler
permalink: "/fr/einstein-discovery/what-are-the-limits/"
video: ihmdSFf7-6Y
start: 1247.8
end: 1381.4
moments:
- at: 1247
  label: Déployer et historique des versions
- at: 1265
  label: S'entraîner sur des données connues
- at: 1278
  label: Limites d'une org gratuite
- at: 1296
  label: Où trouver les limites
- at: 1327
  label: Limites des prédictions
- at: 1352
  label: Surveiller ce que l'on déploie
questions:
- q: Combien de lignes et de colonnes faut-il pour un modèle Einstein Discovery ?
  a: 'Au moins 400 lignes à résultat connu et 3 colonnes : le résultat et deux entrées. Le maximum est de 20 millions de lignes.'
- q: Quelles limites comptent quand des milliers d'utilisateurs verront une prédiction ?
  a: Le nombre de prédictions possibles par période. Comptez les enregistrements notés, leur fréquence de changement et les calculs en masse, puis comparez à votre licence.
links:
- title: 'Salesforce Help : capacités et exigences d''Einstein Discovery'
  url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5
- title: 'Trailhead : déployer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Quand le modèle vous plaît, vous pouvez le déployer depuis le même écran. L'historique des versions garde les anciens calculs, pour revenir en arrière.

Avant de planifier un vrai projet, cherchez les limites. Cherchez dans Salesforce Help « Einstein Discovery Capacities and Requirements ». Les principales pour construire un modèle :

- au moins 400 lignes à résultat connu
- au plus 20 millions de lignes
- au moins 3 colonnes : le résultat et deux autres

Les orgs d'entraînement gratuites permettent moins qu'une org payante. Les chiffres de la vidéo sont de mémoire et de 2021 : vérifiez la page actuelle.

Il y a aussi des limites au nombre de prédictions. Multipliez le nombre d'enregistrements par leur fréquence de changement avant de promettre des scores à toute l'entreprise.

Après le déploiement, ouvrez Model Manager de temps en temps. Cherchez alertes et baisse d'exactitude.

Pour vous entraîner, chargez un fichier sur un sujet que vous connaissez bien, du travail ou d'un loisir. Vous repérerez les insights bizarres bien plus vite qu'avec les données d'un autre.
