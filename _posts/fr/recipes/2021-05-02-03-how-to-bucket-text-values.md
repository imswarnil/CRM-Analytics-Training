---
title: Regrouper des valeurs texte en tranches dans une recette
nav: Tranches de texte
description: Transformez vrai et faux, ou toute liste de valeurs, en libellés clairs. Avec les null, les valeurs restantes et le remplacement de la colonne.
lang: fr
section: recipes
number: 3
slug: how-to-bucket-text-values
icon: tags
permalink: "/fr/recipes/how-to-bucket-text-values/"
video: RwAjt3m4uBU
start: 341.7
end: 622.7
moments:
- at: 341
  label: Ajouter un nœud ou une branche
- at: 391
  label: Transformations d'une colonne texte
- at: 466
  label: Vrai et faux en Yes et No
- at: 506
  label: Valeurs absentes de l'aperçu
- at: 544
  label: Null et valeurs restantes
- at: 569
  label: Garder ou remplacer la colonne
questions:
- q: Une valeur manque dans la liste en créant des tranches. Manque-t-elle dans les données ?
  a: 'Pas forcément. La liste vient d''un échantillon d''aperçu : une valeur rare peut manquer. Saisissez-la, et la recette l''utilisera sur toutes les données.'
- q: Qu'advient-il des valeurs que vous n'avez mises dans aucune tranche ?
  a: Sans l'option des valeurs restantes, ces lignes gardent leur valeur dans le nouveau champ. Activez-la pour leur donner un libellé comme Other.
---
Les valeurs brutes sont souvent peu lisibles. Une tranche (bucket) associe chaque valeur à un libellé.

Cliquez sur le signe plus après la jointure et ajoutez un nœud **Transform**. Un nœud placé sur la ligne change tout ce qui suit. Une branche est un chemin à part : l'autre reste comme avant.

1. Sélectionnez la colonne texte dans l'aperçu. La barre d'outils montre ce qu'on peut faire sur du texte.
2. Cliquez sur **Bucket**. Associez « true » à « Yes » et « false » à « No ».
3. Donnez aux null un libellé, comme « N/A ».
4. Donnez aux valeurs restantes un libellé, comme « Other ».
5. Choisissez de garder ou non la colonne d'origine, puis nommez le nouveau champ.

La nouvelle colonne apparaît tout à droite de l'aperçu, pas à côté de l'originale.

Les valeurs à l'écran viennent d'un échantillon. Si vous savez qu'une valeur existe sans la voir, saisissez-la. Dans le jeu final, supprimez les colonnes inutiles, pour que les utilisateurs ne voient jamais deux champs semblables.
