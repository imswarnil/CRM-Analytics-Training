---
title: Pourquoi les pages de tableau de bord se chargent plus vite
nav: Pourquoi des pages
description: 'Les pages divisent un tableau de bord : seules les requêtes de la page ouverte s''exécutent. Voyez quand les utiliser, et la limite de 20 pages.'
lang: fr
section: dashboard-pages
number: 1
slug: why-pages-are-faster
icon: gauge
permalink: "/fr/dashboard-pages/why-pages-are-faster/"
video: eBN3EyA-wN8
start: 4.3
end: 97.1
moments:
- at: 4
  label: Les requêtes page par page
- at: 44
  label: Afficher et masquer des widgets
- at: 56
  label: La limite de 20 pages
questions:
- q: Un tableau de bord de 40 requêtes s'ouvre lentement. Comment les pages peuvent-elles aider ?
  a: 'Déplacez sur d''autres pages les widgets inutiles au départ. Seules les requêtes de la page visible s''exécutent à l''ouverture : la première page attend moins.'
- q: Que faire avec les pages en plus de découper un long tableau de bord ?
  a: Simuler l'affichage et le masquage. Deux pages à la même mise en page, avec et sans tableau, ressemblent à un tableau de bord qui ouvre et ferme le tableau.
---
Une page de tableau de bord fonctionne comme un onglet à l'intérieur d'un tableau de bord. Il y a deux bonnes raisons d'en utiliser.

**La vitesse.** Chaque graphique, tableau et chiffre a une requête. Avec 40 requêtes sur une page, toutes démarrent à l'ouverture. Mettez-en 15 sur la première page et 25 sur la seconde : l'utilisateur n'attend que les 15 premières.

**Afficher et masquer.** Les pages peuvent aussi être deux états d'un même écran. L'une a le tableau détaillé, l'autre non, et un bouton passe de l'une à l'autre. Pour l'utilisateur, c'est un seul tableau de bord qui change.

Un tableau de bord peut avoir jusqu'à 20 pages. C'est une limite, pas un objectif. S'il vous en faut beaucoup plus, le contenu répond sans doute à plusieurs questions différentes et devrait être réparti en plusieurs tableaux de bord reliés.

Mettez sur la première page ce dont on a besoin chaque jour. Les détails peuvent attendre sur une page ouverte seulement quand on les demande.
