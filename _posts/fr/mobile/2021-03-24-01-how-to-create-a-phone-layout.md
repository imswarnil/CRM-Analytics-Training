---
title: Créer une mise en page mobile pour un tableau de bord
description: Créez la mise en page mobile en dernière étape, retirez ce dont un téléphone n'a pas besoin et testez-la dans l'application mobile CRM Analytics.
lang: fr
section: mobile
number: 1
slug: how-to-create-a-phone-layout
nav: Mise en page mobile
icon: smartphone
permalink: "/fr/mobile/how-to-create-a-phone-layout/"
video: xX95CqeAAwY
start: 3.9
end: 213.6
moments:
- at: 3
  label: Pourquoi la mise en page en dernier
- at: 41
  label: Ce qu'un téléphone affiche sans elle
- at: 97
  label: Créer la mise en page mobile
- at: 120
  label: Retirer et déplacer les widgets
- at: 142
  label: Vérifier sur le téléphone
- at: 164
  label: La version ordinateur ne change pas
questions:
- q: Comment CRM Analytics décide-t-il quelle mise en page afficher ?
  a: Il compare l'appareil aux propriétés d'appareil de chaque mise en page et prend celle qui en a le plus en commun. Si aucune ne convient, il utilise la première, en principe Default.
- q: Si vous supprimez un widget de la mise en page mobile, disparaît-il de l'ordinateur ?
  a: Non. Il est retiré de cette seule mise en page. Vous pouvez le remettre depuis la liste des widgets inutilisés.
links:
- title: 'Trailhead : CRM Analytics en déplacement avec les tableaux de bord mobiles'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_take_analytics_on_the_go
---
Un tableau de bord sans mise en page mobile s'ouvre quand même sur un téléphone. L'application dispose elle-même les widgets, mais le résultat est souvent chargé.

Faites-en la dernière étape. Avec deux mises en page, chaque nouveau graphique doit être placé dans les deux à la main.

1. En mode édition, ouvrez le menu des mises en page en haut et choisissez **Manage Layouts**.
2. Créez une nouvelle mise en page pour les téléphones et nommez-la. Elle démarre comme une copie de la version par défaut.
3. Retirez ce dont un utilisateur mobile n'a pas besoin, comme des liens en plus ou un filtre de date.
4. Déplacez et redimensionnez le reste, le chiffre le plus important en premier.
5. Enregistrez, puis ouvrez le tableau de bord dans l'application mobile sur un vrai téléphone. Tirez vers le bas pour actualiser si vous voyez encore l'ancienne version.

Retirer un widget ici ne touche pas la mise en page ordinateur.

Si le téléphone affiche la mauvaise mise en page, vérifiez les propriétés d'appareil de chacune. Celle qui a le plus de propriétés en commun l'emporte.
