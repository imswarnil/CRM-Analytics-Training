---
title: Télécharger des données en Excel ou CSV
description: Téléchargez un widget en image, Excel ou CSV, obtenez toutes les colonnes avec un tableau de valeurs et relevez sa limite de 100 lignes sans ralentir.
lang: fr
section: share-dashboards
number: 3
slug: how-to-download-data-to-excel
nav: Télécharger des données
icon: download
permalink: "/fr/share-dashboards/how-to-download-data-to-excel/"
video: O3VOuWrCsIY
start: 330.3
end: 596.4
moments:
- at: 330
  label: Image, Excel ou CSV d'un widget
- at: 363
  label: Pourquoi un graphique donne 2 colonnes
- at: 400
  label: La limite de 100 lignes, à relever
- at: 455
  label: Les gros exports à part
- at: 507
  label: Dépasser 10 000 lignes
- at: 588
  label: L'autorisation nécessaire
questions:
- q: Un utilisateur exporte un graphique et n'obtient que deux colonnes. Que lui dire ?
  a: 'L''export contient ce que la requête renvoie : un graphique groupé par nom avec un montant donne deux colonnes. Utilisez un tableau de valeurs pour les lignes avec tous les champs.'
- q: Des utilisateurs ne voient pas l'option de téléchargement. Que vérifier ?
  a: Que leur ensemble d'autorisations contient Download CRM Analytics Data. Puis que les actions de widget ne sont pas masquées sur ce widget.
- q: Pourquoi ne pas relever la limite de lignes sur le tableau du tableau de bord principal ?
  a: 'La requête plus grosse tourne pour tous ceux qui l''ouvrent. Mettez le tableau d''export sur un tableau de bord à part : seuls ceux qui veulent le fichier attendent.'
snippets:
- title: Requête au niveau des lignes avec une limite plus haute
  lang: saql
  code: |
    q = load "Opportunities";
    q = foreach q generate 'Name' as 'Name', 'StageName' as 'StageName', 'Amount' as 'Amount';
    q = order q by 'Amount' desc;
    q = limit q 10000;
---
Ouvrez le menu d'un widget et choisissez **Share** pour télécharger ce seul widget, en image, fichier Excel ou CSV.

Le fichier contient ce que renvoie la requête du widget. Un graphique groupé par nom d'opportunité donne un nom et un montant, rien de plus. Pour tout le détail, téléchargez depuis un **tableau de valeurs** (values table), qui montre les lignes sans regroupement.

Un tableau de valeurs renvoie 100 lignes par défaut, car personne ne défile plus loin sur un tableau de bord. Vous pouvez porter la limite de requête à 10 000 dans l'éditeur. Une limite plus haute se règle dans la requête elle-même, mais votre navigateur doit alors construire le fichier. Avec un tableau large, cela peut durer de longues minutes et échouer. Testez, ou découpez l'export par division ou par année.

Ne mettez pas un gros tableau d'export sur le tableau de bord que tout le monde utilise, car il ralentit chaque visite. Créez un tableau de bord séparé, nommé par exemple Download Data.

Les utilisateurs ont aussi besoin de l'autorisation de télécharger les données, donnée par un ensemble d'autorisations.
