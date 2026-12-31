---
title: 'Einstein Accuracy Analytics : prédit contre réel'
nav: Application de précision
description: Créez l'application de précision depuis Model Manager pour comparer prédit et réel. Voyez les prérequis et pourquoi les équipes oublient cette étape.
lang: fr
section: model-manager
number: 3
slug: how-to-measure-accuracy
icon: gauge
permalink: "/fr/model-manager/how-to-measure-accuracy/"
video: CMAFDfxLQLc
start: 298.4
end: 450.2
moments:
- at: 298
  label: Quand Analyze Accuracy apparaît
- at: 313
  label: L'application crée un tableau de bord
- at: 341
  label: Trouver la page d'aide
- at: 392
  label: Prévoir la vie après le lancement
questions:
- q: Que faut-il avant de pouvoir créer l'application de précision ?
  a: Un modèle actif, des enregistrements notés, des champs mappés à l'objet Salesforce et les autorisations pour créer l'application. Et un état terminal, sinon rien à comparer.
- q: Comment décider qu'un modèle doit être réentraîné ?
  a: Convenez d'une précision minimale avant le lancement et suivez la tendance. Une semaine faible peut être un hasard, mais une baisse continue ou beaucoup de valeurs inconnues imposent de réentraîner.
links:
- title: Gérer les modèles Einstein Discovery en conditions réelles
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
**Analyze Accuracy** construit une application analytique à partir d'un modèle d'application. Son tableau de bord compare le champ prédit au champ réel pour les enregistrements qui ont atteint leur état terminal.

Si vous ne voyez pas l'option, vérifiez ces points :

1. La prédiction a un modèle actif.
2. Au moins un enregistrement a été noté.
3. Les champs du modèle sont mappés à l'objet Salesforce.
4. Vous avez les autorisations pour créer l'application.

Les instructions sont enfouies dans Salesforce Help. Cherchez-y « Accuracy Analytics App » au lieu de parcourir le menu, car il a changé depuis la vidéo.

Les plans de projet oublient souvent cette partie. Les équipes passent leur temps sur la qualité du modèle avant le lancement, puis personne ne vérifie les scores. Mettez au plan un contrôle mensuel et donnez-lui un responsable. Un admin analytique peut le faire, car les données de scoring et le tableau de bord sont déjà sur la même plateforme.
